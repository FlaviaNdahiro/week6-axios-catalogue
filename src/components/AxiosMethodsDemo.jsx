
import { useRef, useState } from "react"
import {
  demonstrateGet,
  demonstratePost,
  demonstratePut,
  demonstratePatch,
  demonstrateDelete,
  demonstrateParallelRequests,
} from "../api/httpMethods.js"

function AxiosMethodsDemo() {
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [canCancel, setCanCancel] = useState(false)

  const controllerRef = useRef(null)

  async function runDemo(demoFunction, cancellable = false) {
    const controller = cancellable ? new AbortController() : null

    controllerRef.current = controller

    try {
      setLoading(true)
      setError("")
      setResult(null)
      setCanCancel(Boolean(controller))

      const data = await demoFunction(controller?.signal)
      setResult(data)
    } catch (err) {
      if (err.code === "ERR_CANCELED") {
        setError("Request cancelled successfully.")
      } else {
        setError(
          err.response?.data?.message ||
          err.message ||
          "The request failed."
        )
      }
    } finally {
      setLoading(false)
      setCanCancel(false)
      controllerRef.current = null
    }
  }

  const demoButtons = [
    {
      label: "GET",
      description: "Retrieve a product and inspect its response",
      cancellable: true,
      action: (signal) => demonstrateGet({ signal }),
    },
    {
      label: "POST",
      description: "Simulate creating a product",
      action: () =>
        demonstratePost({
          title: "Demo Product",
          price: 99.99,
          description: "A product created using Axios POST.",
          category: "beauty",
        }),
    },
    {
      label: "PUT",
      description: "Simulate replacing product information",
      action: () =>
        demonstratePut(1, {
          title: "Updated Demo Product",
          price: 149.99,
          description: "Product information replaced using PUT.",
        }),
    },
    {
      label: "PATCH",
      description: "Simulate updating selected product fields",
      action: () =>
        demonstratePatch(1, {
          price: 79.99,
        }),
    },
    {
      label: "DELETE",
      description: "Simulate deleting a product",
      action: () => demonstrateDelete(1),
    },
    {
      label: "Parallel Requests",
      description: "Fetch products and categories simultaneously",
      action: () => demonstrateParallelRequests(),
    },
  ]

  return (
    <section className="mx-auto max-w-7xl px-6 pb-12">
      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="text-2xl font-bold text-gray-800">
          Axios HTTP Methods Demonstration
        </h2>

        <p className="mt-2 text-sm text-gray-600">
          Test GET, POST, PUT, PATCH, DELETE and parallel requests
          using our reusable Axios client.
        </p>

        <p className="mt-3 rounded-lg bg-yellow-50 p-3 text-sm text-yellow-800">
          Note: DummyJSON simulates write operations. POST, PUT,
          PATCH and DELETE do not permanently change its database.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {demoButtons.map((demo) => (
            <button
              key={demo.label}
              type="button"
              onClick={() =>
                runDemo(demo.action, demo.cancellable)
              }
              disabled={loading}
              className="rounded-xl border border-gray-200 p-4 text-left transition hover:border-green-600 hover:bg-green-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <span className="block font-bold text-green-700">
                {demo.label}
              </span>

              <span className="mt-1 block text-sm text-gray-600">
                {demo.description}
              </span>
            </button>
          ))}
        </div>

        {loading && (
          <div className="mt-6 space-y-3">
            <p className="rounded-lg bg-blue-50 p-4 text-center text-blue-700">
              Sending Axios request...
            </p>

            {canCancel && (
              <button
                type="button"
                onClick={() => controllerRef.current?.abort()}
                className="w-full rounded-lg bg-red-600 px-4 py-2 font-semibold text-white hover:bg-red-700"
              >
                Cancel Request
              </button>
            )}
          </div>
        )}

        {error && (
          <p className="mt-6 rounded-lg bg-red-100 p-4 text-red-700">
            {error}
          </p>
        )}

        {result !== null && (
          <div className="mt-6">
            <h3 className="mb-3 font-semibold text-gray-800">
              API Response
            </h3>

            <pre className="max-h-96 overflow-auto rounded-xl bg-gray-900 p-4 text-sm text-green-300">
              {JSON.stringify(result, null, 2)}
            </pre>
          </div>
        )}
      </div>
    </section>
  )
}

export default AxiosMethodsDemo
