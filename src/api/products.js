
import { dummy } from "./client.js"

// Get products with pagination
export async function getProducts({ limit = 12, skip = 0 } = {}) {
  const { data } = await dummy.get("/products", {
    params: { limit, skip },
  })

  return data
}

// Search products
export async function searchProducts(q) {
  const { data } = await dummy.get("/products/search", {
    params: { q },
  })

  return data.products
}

// Get one product by ID
export async function getProduct(id) {
  const { data } = await dummy.get(`/products/${id}`)

  return data
}

// Get all product categories
export async function getCategories() {
  const { data } = await dummy.get("/products/category-list")

  return data
}

// Get products by category
export async function getProductsByCategory(slug) {
  const { data } = await dummy.get(
    `/products/category/${encodeURIComponent(slug)}`
  )

  return data
}
