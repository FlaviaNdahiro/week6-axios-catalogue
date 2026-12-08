
import { useEffect, useState } from "react"
import {
  getProducts,
  getCategories,
  getProductsByCategory,
  searchProducts,
} from "./api/products.js"

import ProductCard from "./components/ProductCard.jsx"
import ProductSkeleton from "./components/ProductSkeleton.jsx"

function App() {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [searchQuery, setSearchQuery] = useState("")
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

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
          console.error("Failed to load categories:", err.message)
        }
      }
    }

    loadCategories()

    return () => controller.abort()
  }, [])

  // Load products, filter by category, and search
  useEffect(() => {
    const controller = new AbortController()
    const query = searchQuery.trim()

    async function loadProducts() {
      try {
        setLoading(true)
        setError("")

        let productsData

        if (query) {
          // Search products using Axios
          productsData = await searchProducts(query, {
            signal: controller.signal,
          })
        } else if (selectedCategory === "all") {
          // Load the first 12 products
          productsData = await getProducts({
            limit: 12,
            skip: 0,
            signal: controller.signal,
          })
        } else {
          // Load products from the selected category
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

        setProducts(results)
      } catch (err) {
        if (err.code !== "ERR_CANCELED") {
          setError(
            err.response?.data?.message ||
            err.message ||
            "Failed to load products."
          )
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    // Wait briefly while the user is typing
    const delay = query ? 300 : 0

    const timer = setTimeout(() => {
      loadProducts()
    }, delay)

    // Cancel the previous request when the search changes
    return () => {
      clearTimeout(timer)
      controller.abort()
    }
  }, [searchQuery, selectedCategory])

  return (
    <main className="min-h-screen bg-gray-50">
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

      <section className="mx-auto max-w-7xl px-6 py-10">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-800">
            Our Products
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            {products.length} products displayed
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
            {Array.from({ length: 12 }).map((_, index) => (
              <ProductSkeleton key={index} />
            ))}
          </div>
        )}

        {/* Error message */}
        {!loading && error && (
          <p className="rounded-lg bg-red-100 p-4 text-center text-red-700">
            {error}
          </p>
        )}

        {/* Product cards */}
        {!loading && !error && products.length > 0 && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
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

        {!loading && !error && (
          <p className="mt-8 text-sm text-gray-500">
            Available categories: {categories.length}
          </p>
        )}
      </section>
    </main>
  )
}

export default App
