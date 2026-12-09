import axios from "axios"

export function getErrorMessage(
  error,
  fallback = "Something went wrong."
) {
  if (!error) {
    return fallback
  }

  // Handle cancelled requests
  if (axios.isCancel(error) || error.code === "ERR_CANCELED") {
    return "Request cancelled successfully."
  }

  // Handle timeout errors
  if (
    error.code === "ECONNABORTED" ||
    error.code === "ETIMEDOUT"
  ) {
    return "Request timed out. Please try again."
  }

  // Handle network errors
  if (!error.response && error.request) {
    return "Network error. Please check your internet connection."
  }

  // Handle server responses
  if (error.response) {
    const status = error.response.status

    if (status === 404) {
      return "The requested resource was not found."
    }

    if (status >= 500) {
      return "The server encountered an error. Please try again later."
    }

    return (
      error.response.data?.message ||
      fallback
    )
  }

  return error.message || fallback
}