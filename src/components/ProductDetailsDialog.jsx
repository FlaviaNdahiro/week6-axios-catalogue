
import { useEffect, useRef } from "react"

function ProductDetailsDialog({
  product,
  loading,
  error,
  onClose,
}) {
  const dialogRef = useRef(null)

  // Open or close the dialog when the selected product changes
  useEffect(() => {
    const dialog = dialogRef.current

    if (!dialog) return

    if (product && !dialog.open) {
      dialog.showModal()
    }

    if (!product && dialog.open) {
      dialog.close()
    }
  }, [product])

  // Handle closing the dialog
  function handleClose() {
    onClose()
  }

  return (
    <dialog
      ref={dialogRef}
      onClose={handleClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) {
          dialogRef.current.close()
        }
      }}
      className="w-11/12 max-w-3xl rounded-2xl p-0 shadow-2xl backdrop:bg-black/60"
    >
      <div className="p-6">
        {/* Dialog header */}
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-800">
            Product Details
          </h2>

          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className="rounded-lg px-3 py-1 text-2xl text-gray-500 hover:bg-gray-100"
            aria-label="Close dialog"
          >
            &times;
          </button>
        </div>

        {/* Loading state */}
        {loading && (
          <p className="py-12 text-center text-gray-500">
            Loading product details...
          </p>
        )}

        {/* Error state */}
        {error && (
          <p className="rounded-lg bg-red-100 p-4 text-red-700">
            {error}
          </p>
        )}

        {/* Product information */}
        {product && !loading && !error && product.title && (
          <div className="grid gap-6 md:grid-cols-2">
            {/* Product image */}
            <div className="flex items-center justify-center rounded-xl bg-gray-50 p-6">
              <img
                src={product.thumbnail}
                alt={product.title}
                className="max-h-72 w-full object-contain"
              />
            </div>

            {/* Product details */}
            <div>
              <h3 className="text-2xl font-bold text-gray-800">
                {product.title}
              </h3>

              <p className="mt-3 text-gray-600">
                {product.description}
              </p>

              <p className="mt-5 text-2xl font-bold text-green-700">
                ${product.price?.toFixed(2)}
              </p>

              <p className="mt-2 text-yellow-600">
                {"\u2605"} {product.rating} / 5
              </p>

              <div className="mt-5 space-y-2 text-sm text-gray-600">
                <p>
                  <strong>Brand:</strong>{" "}
                  {product.brand || "Not available"}
                </p>

                <p className="capitalize">
                  <strong>Category:</strong> {product.category}
                </p>

                <p>
                  <strong>Stock:</strong> {product.stock}
                </p>

                <p>
                  <strong>Availability:</strong>{" "}
                  {product.availabilityStatus}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </dialog>
  )
}

export default ProductDetailsDialog
