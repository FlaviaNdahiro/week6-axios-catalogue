
function ProductCard({ product, onClick }) {
  return (
    <article
      onClick={onClick}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault()
          onClick()
        }
      }}
      role="button"
      tabIndex={0}
      aria-label={`View details for ${product.title}`}
      className="cursor-pointer overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm transition-shadow hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-green-600"
    >
      {/* Product image */}
      <div className="flex h-56 items-center justify-center bg-gray-50 p-4">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="h-full w-full object-contain"
          loading="lazy"
        />
      </div>

      {/* Product information */}
      <div className="p-5">
        <h2 className="min-h-14 line-clamp-2 text-lg font-semibold text-gray-800">
          {product.title}
        </h2>

        <div className="mt-4 flex items-center justify-between">
          <p className="text-xl font-bold text-green-700">
            ${product.price.toFixed(2)}
          </p>

          <p className="text-sm font-medium text-yellow-600">
            {"\u2605"} {product.rating}
          </p>
        </div>

        <p className="mt-2 text-sm capitalize text-gray-500">
          {product.category}
        </p>

        <p className="mt-4 text-sm font-medium text-green-700">
          Click to view details
        </p>
      </div>
    </article>
  )
}

export default ProductCard
