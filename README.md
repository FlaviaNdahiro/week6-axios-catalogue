# Product Catalogue - Axios and React

## Project Overview

A responsive Product Catalogue built with React, Vite, Tailwind CSS, and Axios. The application retrieves product information from the DummyJSON API and allows users to browse, search, filter, and view product details.

## Features

- Display products in a responsive grid.
- Fetch products from the DummyJSON API using Axios.
- Load product categories and filter products by category.
- Search products with request cancellation using AbortController.
- Load more products using pagination.
- View detailed product information in a dialog.
- Display loading, error, and empty states.
- Demonstrate Axios GET, POST, PUT, PATCH, and DELETE methods.
- Demonstrate parallel API requests using Promise.all.
- Configure a reusable Axios instance with a base URL, timeout, and default headers.

## Technologies Used

- React
- Vite
- JavaScript
- Tailwind CSS
- Axios
- DummyJSON API

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/FlaviaNdahiro/week6-axios-catalogue.git
```

### 2. Navigate into the project

```bash
cd week6-axios-catalogue
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal.

### 5. Build for production

```bash
npm run build
```

## Axios Service Layer

The API logic is separated from the React components.

- `src/api/client.js` creates a reusable Axios instance with the API base URL, timeout, and default headers.
- `src/api/products.js` contains functions for retrieving products, searching, loading categories, filtering by category, and retrieving a single product.
- `src/api/httpMethods.js` demonstrates the different HTTP methods and parallel requests.

This separation makes the application easier to maintain and reuse.

## Axios vs Fetch API

### Three things that are shorter with Axios

1. **Automatic JSON handling:** Axios automatically transforms JSON responses. With Fetch, I need to call `response.json()` separately.
2. **Simpler response access:** Axios provides the response body directly through `response.data`, while Fetch requires an additional step to extract the body.
3. **Reusable configuration:** Axios allows me to create an instance with a shared base URL, timeout, and default headers using `axios.create()`. With Fetch, I need to configure and reuse these settings manually.

### One manual task

Although Axios supports request cancellation through AbortController, I still need to create the controller, pass its signal to the request, and call `abort()` when cancellation is needed. Axios does not decide automatically when a request should be cancelled.

## API Source

Product data is provided by [DummyJSON](https://dummyjson.com/).

**Note:** DummyJSON simulates POST, PUT, PATCH, and DELETE operations. These operations return sample responses but do not permanently modify the database.

## Author

**Flavia Ndahiro**

GitHub: [FlaviaNdahiro](https://github.com/FlaviaNdahiro)
