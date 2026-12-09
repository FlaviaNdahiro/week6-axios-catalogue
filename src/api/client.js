
import axios from "axios"
import { getErrorMessage } from "./errorHandler.js"

export const storeApi = axios.create({
  baseURL: "https://dummyjson.com",
  timeout: 10000,
  headers: {
    Accept: "application/json",
  },
})

// Request interceptor
storeApi.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token")

    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }

    // Record request start time.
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

// Response interceptor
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
  (error) => {
    error.userMessage = getErrorMessage(error)

    // Handle expired or invalid authentication.
    if (error.response?.status === 401) {
      localStorage.removeItem("token")
      window.location.href = "/login.html"
    }

    return Promise.reject(error)
  }
)
