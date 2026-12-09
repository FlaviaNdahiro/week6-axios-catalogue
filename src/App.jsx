
import { useEffect, useState } from "react"

import {
  getProducts,
  getCategories,
  getProductsByCategory,
  searchProducts,
  getProduct,
} from "./api/products.js"

import { getErrorMessage } from "./api/errorHandler.js"

import ProductCard from "./components/ProductCard.jsx"
import ProductSkeleton from "./components/ProductSkeleton.jsx"
import ProductDetailsDialog from "./components/ProductDetailsDialog.jsx"
import AxiosMethodsDemo from "./components/AxiosMethodsDemo.jsx"
import ErrorMessage from "./components/ErrorMessage.jsx"
import NetworkStatus from "./components/NetworkStatus.jsx"

const PAGE_SIZE = 12

function App() {
  const [products, setProducts] = useState([])
  const [remainingProducts, setRemainingProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [searchQuery, setSearchQuery] = useState("")
  const [totalProducts, setTotalProducts] = useState(0)
  const [nextSkip, setNextSkip] = useState(0)
  const [hasMore, setHasMore] = useState(false)
  const [loading, setLoading] = useState(true)
  const [loadingMore, setLoadingMore] = useState(false)
  const [error, setError] = useState("")
  const [loadMoreError, setLoadMoreError] = useState("")
  const [retryCount, setRetryCount] = useState(0)

  // Product details dialog state
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [detailsLoading, setDetailsLoading] = useState(false)
  const [detailsError, setDetailsError] = useState("")

  // Load categories once
  useEffect(() => {
    const controller = new AbortController()

    async function loadCategories() {
      try {
        const categoriesData = await getCategories({
          signal: controller.signal,
        })

        setCategories(categoriesData)
      } catch (err) {
        if (err.code !== "ERR_CANCELED") {
          console.error(
            "Failed to load categories:",
            getErrorMessage(err, "Failed to load categories.")
          )
        }
      }
    }

    loadCategories()

    return () => controller.abort()
  }, [])

  // Load products, search, and filter by category
  useEffect(() => {
    const controller = new AbortController()
    const query = searchQuery.trim()

    async function loadCatalogue() {
      try {
        setLoading(true)
        setError("")
        setLoadMoreError("")
        setProducts([])
        setRemainingProducts([])
        setTotalProducts(0)
        setNextSkip(0)
        setHasMore(false)

        let productsData

        if (query) {
          productsData = await searchProducts(query, {
            signal: controller.signal,
          })
        } else if (selectedCategory === "all") {
          productsData = await getProducts({
            limit: PAGE_SIZE,
            skip: 0,
            signal: controller.signal,
          })
        } else {
          productsData = await getProductsByCategory(
            selectedCategory,
            { signal: controller.signal }
          )
        }

        let results = productsData.products

        // Apply category filter to search results
        if (query && selectedCategory !== "all") {
          results = results.filter(
            (product) => product.category === selectedCategory
          )
        }

        // Display the first 12 products
        setProducts(results.slice(0, PAGE_SIZE))

        // Keep remaining products for Load More
        setRemainingProducts(results.slice(PAGE_SIZE))

        const isFullCatalogue =
          !query && selectedCategory === "all"

        setTotalProducts(
          isFullCatalogue ? productsData.total : results.length
        )

        setHasMore(
          isFullCatalogue
            ? productsData.total > productsData.products.length
            : results.length > PAGE_SIZE
        )

        if (isFullCatalogue) {
          setNextSkip(productsData.products.length)
        }
      } catch (err) {
        if (err.code !== "ERR_CANCELED") {
          setError(
            err.userMessage ||
            getErrorMessage(err, "Failed to load products.")
          )
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    // Debounce search requests
    const delay = query ? 300 : 0
    const timer = setTimeout(loadCatalogue, delay)

    // Cancel previous requests when filters change
    return () => {
      clearTimeout(timer)
      controller.abort()
    }
  }, [searchQuery, selectedCategory, retryCount])

  // Retry loading the catalogue
  function handleRetry() {
    setRetryCount((currentCount) => currentCount + 1)
  }

  // Fetch full details when a product is clicked
  async function handleProductClick(productId) {
    try {
      setSelectedProduct(null)
      setDetailsError("")
      setDetailsLoading(true)

      const productData = await getProduct(productId)

      setSelectedProduct(productData)
    } catch (err) {
      if (err.code !== "ERR_CANCELED") {
        const message =
          err.userMessage ||
          getErrorMessage(err, "Failed to load product details.")

        console.error("Failed to load product details:", message)

        setDetailsError(message)
        setSelectedProduct({ id: productId })
      }
    } finally {
      setDetailsLoading(false)
    }
  }

  // Close product details dialog
  function handleCloseDetails() {
    setSelectedProduct(null)
    setDetailsError("")
  }

  // Load the next 12 products
  async function handleLoadMore() {
    try {
      setLoadingMore(true)
      setLoadMoreError("")

      if (remainingProducts.length > 0) {
        const nextProducts = remainingProducts.slice(0, PAGE_SIZE)

        setProducts((currentProducts) => [
          ...currentProducts,
          ...nextProducts,
        ])

        setRemainingProducts((currentProducts) =>
          currentProducts.slice(PAGE_SIZE)
        )

        setHasMore(remainingProducts.length > PAGE_SIZE)
      } else {
        const productsData = await getProducts({
          limit: PAGE_SIZE,
          skip: nextSkip,
        })

        setProducts((currentProducts) => [
          ...currentProducts,
          ...productsData.products,
        ])

        const newSkip = nextSkip + productsData.products.length

        setNextSkip(newSkip)
        setHasMore(newSkip < productsData.total)
      }
    } catch (err) {
      setLoadMoreError(
        err.userMessage ||
        getErrorMessage(err, "Could not load more products.")
      )
    } finally {
      setLoadingMore(false)
    }
  }

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Online/offline connection status */}
      <NetworkStatus />

      {/* Header */}
      <header className="bg-green-700 px-6 py-8 text-white">
        <div className="mx-auto max-w-7xl">
          <h1 className="text-3xl font-bold">
            Product Catalogue
          </h1>

          <p className="mt-2 text-green-100">
            Explore our collection of products.
          </p>
        </div>
      </header>

      {/* Product catalogue */}
      <section className="mx-auto max-w-7xl px-6 py-10">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-800">
            Our Products
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            {loading
              ? "Loading products..."
              : `${products.length} of ${totalProducts} products displayed`}
          </p>
        </div>

        {/* Search and category filters */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row">
          <div className="flex-1">
            <label
              htmlFor="search"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              Search products
            </label>

            <input
              id="search"
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search by product name..."
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
            />
          </div>

          <div className="sm:w-64">
            <label
              htmlFor="category"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              Filter by category
            </label>

            <select
              id="category"
              value={selectedCategory}
              onChange={(event) =>
                setSelectedCategory(event.target.value)
              }
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-700 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
            >
              <option value="all">All Categories</option>

              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Loading skeleton */}
        {loading && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: PAGE_SIZE }).map((_, index) => (
              <ProductSkeleton key={index} />
            ))}
          </div>
        )}

        {/* Reusable error message */}
        {!loading && error && (
          <ErrorMessage
            message={error}
            onRetry={handleRetry}
            title="Unable to load products"
          />
        )}

        {/* Product cards */}
        {!loading && !error && products.length > 0 && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onClick={() => handleProductClick(product.id)}
              />
            ))}
          </div>
        )}

        {/* Empty state */}
        {!loading && !error && products.length === 0 && (
          <p className="py-12 text-center text-gray-500">
            No products found. Try another search.
          </p>
        )}

        {/* Load More button */}
        {!loading && !error && hasMore && (
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={handleLoadMore}
              disabled={loadingMore}
              className="rounded-lg bg-green-700 px-8 py-3 font-semibold text-white transition hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loadingMore ? "Loading..." : "Load More"}
            </button>
          </div>
        )}

        {/* Load More error */}
        {loadMoreError && (
          <div className="mt-4">
            <ErrorMessage message={loadMoreError} />
          </div>
        )}

        {/* Category count */}
        {!loading && !error && (
          <p className="mt-8 text-sm text-gray-500">
            Available categories: {categories.length}
          </p>
        )}
      </section>

      {/* Axios HTTP methods demonstration */}
      <AxiosMethodsDemo />

      {/* Product details dialog */}
      <ProductDetailsDialog
        product={selectedProduct}
        loading={detailsLoading}
        error={detailsError}
        onClose={handleCloseDetails}
      />
    </main>
  )
}

export default App
