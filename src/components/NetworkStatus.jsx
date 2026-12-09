
import { useEffect, useState } from "react"

function NetworkStatus() {
  const [isOnline, setIsOnline] = useState(
    () => navigator.onLine
  )

  useEffect(() => {
    function handleOnline() {
      setIsOnline(true)
    }

    function handleOffline() {
      setIsOnline(false)
    }

    window.addEventListener("online", handleOnline)
    window.addEventListener("offline", handleOffline)

    return () => {
      window.removeEventListener("online", handleOnline)
      window.removeEventListener("offline", handleOffline)
    }
  }, [])

  if (isOnline) {
    return null
  }

  return (
    <div
      role="alert"
      aria-live="assertive"
      className="fixed left-0 top-0 z-50 w-full bg-red-600 px-4 py-3 text-center font-semibold text-white shadow-lg"
    >
      You are offline. Please check your internet connection.
    </div>
  )
}

export default NetworkStatus
