
function ErrorMessage({
  message,
  onRetry,
  title = "Something went wrong",
}) {
  if (!message) {
    return null
  }

  return (
    <div
      role="alert"
      className="rounded-lg border border-red-200 bg-red-50 p-6 text-center"
    >
      <h3 className="text-lg font-semibold text-red-800">
        {title}
      </h3>

      <p className="mt-2 text-red-700">
        {message}
      </p>

      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-4 rounded-lg bg-green-700 px-6 py-2 font-semibold text-white transition hover:bg-green-800"
        >
          Try Again
        </button>
      )}
    </div>
  )
}

export default ErrorMessage
