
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
- Reusable error message component with a retry button.
- Detect online and offline network status.
- Demonstrate Axios GET, POST, PUT, PATCH, and DELETE methods.
- Demonstrate parallel API requests using Promise.all.
- Configure a reusable Axios instance with a base URL, timeout, and default headers.
- Use request and response interceptors.
- Automatically retry eligible temporary request failures.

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

### 6. Run lint checks

```bash
npm run lint
```

## Axios Service Layer

The API logic is separated from the React components.

- `src/api/client.js` creates a reusable Axios instance with the API base URL, timeout, default headers, request interceptors, response interceptors, and retry logic.
- `src/api/products.js` contains functions for retrieving products, searching, loading categories, filtering by category, and retrieving a single product.
- `src/api/httpMethods.js` demonstrates the different HTTP methods and parallel requests.
- `src/api/errorHandler.js` converts Axios errors into user-friendly messages.
- `src/components/ErrorMessage.jsx` displays reusable error messages and a retry button.
- `src/components/NetworkStatus.jsx` detects when the browser goes offline or comes back online.

## Error Handling

The application classifies common Axios errors and displays friendly messages.

| Error type | User-facing behavior |
|---|---|
| 400 Bad Request | Displays an invalid request message. |
| 401 Unauthorized | Removes the stored token and redirects to `/login.html`. |
| 403 Forbidden | Displays a permission error. |
| 404 Not Found | Displays a resource not found message. |
| 409 Conflict | Displays a conflict message. |
| 422 Unprocessable Entity | Displays an invalid information message. |
| 429 Too Many Requests | Asks the user to wait before trying again. |
| 500 Server Error | Displays a server error message. |
| 502, 503, 504 | Displays a temporary service error. |
| Network error | Asks the user to check their internet connection. |
| Timeout | Asks the user to try again. |
| Cancelled request | Does not display an error message. |
| Unexpected response | Displays a friendly unexpected response message. |

## Axios Interceptors

### Request interceptor

The request interceptor:

- Reads the authentication token from localStorage.
- Adds the token as a Bearer Authorization header when available.
- Records the request start time.
- Logs request information during development.

### Response interceptor

The response interceptor:

- Logs response status and request duration during development.
- Attaches a friendly message to failed requests as `error.userMessage`.
- Removes an invalid token after a 401 response.
- Redirects to `/login.html` after a 401 response.
- Rejects errors so components can handle them.

## Automatic Retry Strategy

The Axios client retries eligible temporary failures automatically.

- Maximum retries: 3.
- First retry: 500 milliseconds.
- Second retry: 1000 milliseconds.
- Third retry: 2000 milliseconds.

Eligible failures include:

- Network errors.
- Timeout errors.
- HTTP 429.
- HTTP 502.
- HTTP 503.
- HTTP 504.

Retries are limited to GET, HEAD, OPTIONS, PUT, and DELETE requests. POST and PATCH requests are not automatically retried.

Cancelled requests are not retried.

## Network Status

The NetworkStatus component listens for browser `online` and `offline` events.

When the browser loses its connection, a red warning banner appears. When the connection returns, the banner disappears automatically.

## Error Handling Test Matrix

| Test | Expected result |
|---|---|
| 404 request | Friendly resource not found message. |
| 500 request | Friendly server error message. |
| Timeout | Timeout message and eligible retry attempts. |
| Offline mode | Offline banner appears. |
| Restore internet | Offline banner disappears. |
| Slow 4G | Requests may take longer; timeout and retry handling can be observed if a timeout occurs. |
| Blocked request URL | Network error message is displayed. |
| Cancel request | No error message is displayed for cancellation. |

**Testing note:** The error-handling test cases above describe expected behavior. Only mark a test as passed after actually performing it.

## Axios vs Fetch API

### Three things that are shorter with Axios

1. **Automatic JSON handling:** Axios automatically transforms JSON responses. With Fetch, I need to call `response.json()` separately.
2. **Simpler response access:** Axios provides the response body directly through `response.data`, while Fetch requires an additional step to extract the body.
3. **Reusable configuration:** Axios allows me to create an instance with a shared base URL, timeout, and default headers using `axios.create()`. With Fetch, I need to configure and reuse these settings manually.

### One manual task

Although Axios supports request cancellation through AbortController, I still need to create the controller, pass its signal to the request, and call `abort()` when cancellation is needed. Axios does not decide automatically when a request should be cancelled.

## Screenshots

Add screenshots of the following application states:

1. Product catalogue displaying products.
2. Search and category filtering.
3. Product details dialog.
4. Friendly error message with retry button.
5. Offline warning banner.
6. Successful connection restored.

Store your screenshots in the project's `screenshots` folder and add them here when available.

## API Source

Product data is provided by [DummyJSON](https://dummyjson.com/).

**Note:** DummyJSON simulates POST, PUT, PATCH, and DELETE operations. These operations return sample responses but do not permanently modify the database.

## Author

**Flavia Ndahiro**

GitHub: [FlaviaNdahiro](https://github.com/FlaviaNdahiro)

Repository: [week6-axios-catalogue](https://github.com/FlaviaNdahiro/week6-axios-catalogue)
