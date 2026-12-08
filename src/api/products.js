
import { storeApi } from "./client.js"

// Get products with pagination
export async function getProducts({
  limit = 12,
  skip = 0,
  signal,
} = {}) {
  const { data } = await storeApi.get("/products", {
    params: { limit, skip },
    signal,
  })

  return data
}

// Search products
export async function searchProducts(q, { signal } = {}) {
  const { data } = await storeApi.get("/products/search", {
    params: { q },
    signal,
  })

  return data
}

// Get one product by ID
export async function getProduct(id) {
  const { data } = await storeApi.get(`/products/${id}`)
  return data
}

// Get categories
export async function getCategories() {
  const { data } = await storeApi.get("/products/categories")
  return data
}

// Get products by category
export async function getProductsByCategory(category) {
  const { data } = await storeApi.get(
    `/products/category/${encodeURIComponent(category)}`
  )

  return data
}
