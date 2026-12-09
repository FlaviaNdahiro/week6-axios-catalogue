
import axios from "axios"

export function getErrorMessage(
  error,
  fallback = "Something went wrong."
) {
  if (!error) {
    return fallback
  }

  // Cancelled requests should not display an error.
  if (
    axios.isCancel(error) ||
    error.code === "ERR_CANCELED"
  ) {
    return null
  }

  // Timeout errors.
  if (
    error.code === "ECONNABORTED" ||
    error.code === "ETIMEDOUT"
  ) {
    return "The request took too long. Please try again."
  }

  // Network and offline errors.
  if (
    error.code === "ERR_NETWORK" ||
    (!error.response && error.request)
  ) {
    return "Unable to connect. Please check your internet connection."
  }

  // HTTP response errors.
  if (error.response) {
    const status = error.response.status

    const messages = {
      400: "Invalid request. Please check your information.",
      401: "Your session has expired. Please log in again.",
      403: "You do not have permission to access this resource.",
      404: "The requested resource was not found.",
      409: "A conflict occurred. Please try again.",
      422: "The submitted information is invalid.",
      429: "Too many requests. Please wait before trying again.",
      500: "The server encountered an error. Please try again later.",
      502: "The server received an invalid response. Please try again.",
      503: "The service is temporarily unavailable. Please try again.",
      504: "The server took too long to respond. Please try again.",
    }

    if (messages[status]) {
      return messages[status]
    }

    if (status >= 500) {
      return "A server error occurred. Please try again later."
    }

    if (status >= 400) {
      return "Your request could not be completed."
    }
  }

  // Invalid or unexpected response data.
  if (
    error.code === "ERR_BAD_RESPONSE" ||
    error.code === "ERR_BAD_REQUEST"
  ) {
    return "The server returned an unexpected response."
  }

  return fallback
}
