
import axios from "axios"
import { getErrorMessage } from "./errorHandler.js"

const MAX_RETRIES = 3

const RETRYABLE_METHODS = [
  "get",
  "head",
  "options",
  "put",
  "delete",
]

const RETRYABLE_STATUSES = [429, 502, 503, 504]

// Wait before retrying a request.
function wait(delay) {
  return new Promise((resolve) => setTimeout(resolve, delay))
}

// Check whether an error can be retried.
function shouldRetry(error) {
  if (!error || axios.isCancel(error)) {
    return false
  }

  if (error.code === "ERR_CANCELED") {
    return false
  }

  const method = error.config?.method?.toLowerCase()

  if (!RETRYABLE_METHODS.includes(method)) {
    return false
  }

  // Retry temporary server errors.
  if (RETRYABLE_STATUSES.includes(error.response?.status)) {
    return true
  }

  // Retry network and timeout errors.
  if (
    error.code === "ERR_NETWORK" ||
    error.code === "ECONNABORTED" ||
    error.code === "ETIMEDOUT" ||
    (!error.response && error.request)
  ) {
    return true
  }

  return false
}

export const storeApi = axios.create({
  baseURL: "https://dummyjson.com",
  timeout: 10000,
  headers: {
    Accept: "application/json",
  },
})

// Request interceptor.
storeApi.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token")

    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }

    config.metadata = {
      ...config.metadata,
      startTime: Date.now(),
    }

    if (import.meta.env.DEV) {
      console.log(
        `[Axios] ${config.method?.toUpperCase()} ${config.url}`
      )
    }

    return config
  },
  (error) => Promise.reject(error)
)

// Response interceptor.
storeApi.interceptors.response.use(
  (response) => {
    const startTime = response.config.metadata?.startTime
    const duration = startTime
      ? Date.now() - startTime
      : null

    if (import.meta.env.DEV) {
      console.log(
        `[Axios] Response ${response.status} - ${duration}ms`
      )
    }

    return response
  },
  async (error) => {
    const config = error.config

    // Retry eligible temporary failures.
    if (config && shouldRetry(error)) {
      config.__retryCount = config.__retryCount || 0

      if (config.__retryCount < MAX_RETRIES) {
        config.__retryCount += 1

        const delay = 500 * 2 ** (config.__retryCount - 1)

        if (import.meta.env.DEV) {
          console.log(
            `[Axios] Retry ${config.__retryCount}/${MAX_RETRIES} in ${delay}ms`
          )
        }

        await wait(delay)

        return storeApi(config)
      }
    }

    // Attach a friendly error message after retries finish.
    error.userMessage = getErrorMessage(error)

    // Handle expired or invalid authentication.
    if (error.response?.status === 401) {
      localStorage.removeItem("token")
      window.location.href = "/login.html"
    }

    return Promise.reject(error)
  }
)
