// ============================================================
// API Client Abstraction Layer
// ============================================================

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "/api"

type RequestMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE"

interface RequestConfig {
  method?: RequestMethod
  body?: unknown
  headers?: Record<string, string>
  cache?: RequestCache
  tags?: string[]
}

class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
    public data?: unknown
  ) {
    super(message)
    this.name = "ApiError"
  }
}

async function request<T>(
  endpoint: string,
  config: RequestConfig = {}
): Promise<T> {
  const { method = "GET", body, headers = {}, cache, tags } = config

  const url = `${API_BASE_URL}${endpoint}`

  const fetchOptions: RequestInit & { next?: { tags?: string[] } } = {
    method,
    headers: {
      "Content-Type": "application/json",
      ...headers,
    },
    ...(cache && { cache }),
    ...(tags && { next: { tags } }),
  }

  if (body) {
    fetchOptions.body = JSON.stringify(body)
  }

  const response = await fetch(url, fetchOptions)

  if (!response.ok) {
    const errorData = await response.json().catch(() => null)
    throw new ApiError(
      response.status,
      errorData?.message || `Request failed with status ${response.status}`,
      errorData
    )
  }

  return response.json()
}

// Typed API methods
export const api = {
  get: <T>(endpoint: string, config?: Omit<RequestConfig, "method" | "body">) =>
    request<T>(endpoint, { ...config, method: "GET" }),

  post: <T>(endpoint: string, body?: unknown, config?: Omit<RequestConfig, "method" | "body">) =>
    request<T>(endpoint, { ...config, method: "POST", body }),

  put: <T>(endpoint: string, body?: unknown, config?: Omit<RequestConfig, "method" | "body">) =>
    request<T>(endpoint, { ...config, method: "PUT", body }),

  patch: <T>(endpoint: string, body?: unknown, config?: Omit<RequestConfig, "method" | "body">) =>
    request<T>(endpoint, { ...config, method: "PATCH", body }),

  delete: <T>(endpoint: string, config?: Omit<RequestConfig, "method" | "body">) =>
    request<T>(endpoint, { ...config, method: "DELETE" }),
}

export { ApiError }
