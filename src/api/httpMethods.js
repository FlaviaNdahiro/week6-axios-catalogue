
import { storeApi } from "./client.js"

// GET: Retrieve data and inspect the Axios response
export async function demonstrateGet({ signal } = {}) {
  const response = await storeApi.get("/products/1", {
    params: {
      select: "id,title,price,category",
    },
    headers: {
      "X-Demo-Request": "GET demonstration",
    },
    signal,
  })

  return {
    data: response.data,
    status: response.status,
    headers: response.headers,
  }
}

// POST: Create a new product
export async function demonstratePost(product) {
  const response = await storeApi.post("/products/add", product)

  return response.data
}

// PUT: Replace product information
export async function demonstratePut(id, product) {
  const response = await storeApi.put(`/products/${id}`, product)

  return response.data
}

// PATCH: Update selected product fields
export async function demonstratePatch(id, updates) {
  const response = await storeApi.patch(`/products/${id}`, updates)

  return response.data
}

// DELETE: Delete a product
export async function demonstrateDelete(id) {
  const response = await storeApi.delete(`/products/${id}`)

  return response.data
}

// Parallel requests: Fetch products and categories together
export async function demonstrateParallelRequests() {
  const [productsResponse, categoriesResponse] = await Promise.all([
    storeApi.get("/products", {
      params: { limit: 5 },
    }),
    storeApi.get("/products/category-list"),
  ])

  return {
    products: productsResponse.data,
    categories: categoriesResponse.data,
  }
}
