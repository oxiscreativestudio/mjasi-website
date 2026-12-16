// API client configuration and utilities
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ||
  (process.env.NODE_ENV === "development" ? "http://127.0.0.1:8000/api" : "")

export interface ApiError {
  message: string
  errors?: Record<string, string[]>
}

/**
 * Pure stateless Bearer-token API client for Laravel backend.
 * No CSRF, no cookies, no Sanctum SPA behavior.
 */
export class ApiClient {
  private static instance: ApiClient
  private token: string | null = null

  private constructor() {
    if (typeof window !== "undefined") {
      this.token = localStorage.getItem("auth_token")
    }
  }

  private getApiBaseUrl(): string {
    if (!API_BASE_URL) {
      throw new Error("NEXT_PUBLIC_API_URL must be configured outside development.")
    }

    return API_BASE_URL
  }

  static getInstance(): ApiClient {
    if (!ApiClient.instance) {
      ApiClient.instance = new ApiClient()
    }
    return ApiClient.instance
  }

  setToken(token: string | null) {
    this.token = token
    if (typeof window !== "undefined") {
      if (token) {
        localStorage.setItem("auth_token", token)
      } else {
        localStorage.removeItem("auth_token")
      }
    }
  }

  getToken(): string | null {
    return this.token
  }

  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const headers: HeadersInit = {
      Accept: "application/json",
      ...(options.headers || {}),
    }

    // Set Content-Type for JSON, but not for FormData
    if (!(options.body instanceof FormData)) {
      (headers as Record<string, string>)["Content-Type"] = "application/json"
    }

    // Attach Bearer token if available
    if (this.token) {
      (headers as Record<string, string>)["Authorization"] = `Bearer ${this.token}`
    }

    // Attach active role (if set) so backend can honor role-scoped queries
    try {
      if (typeof window !== "undefined") {
        const activeRole = window.localStorage.getItem("activeRole")
        if (activeRole) {
          const normalizedActiveRole = activeRole.toString().trim().toLowerCase().replace(/[-\s]+/g, "_")
          const requestHeaders = headers as Record<string, string>
          requestHeaders["X-Active-Role"] = normalizedActiveRole === "admin" ? "super_admin" : normalizedActiveRole
        }
      }
    } catch {
      // ignore localStorage access errors
    }

    const response = await fetch(`${this.getApiBaseUrl()}${endpoint}`, {
      ...options,
      headers,
    })

    // Handle 204 No Content
    if (response.status === 204) {
      return {} as T
    }

    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: "An error occurred" }))
      throw error as ApiError
    }

    return response.json()
  }

  get<T>(endpoint: string): Promise<T> {
    return this.request<T>(endpoint, { method: "GET" })
  }

  post<T>(endpoint: string, data?: unknown): Promise<T> {
    const body = data instanceof FormData ? data : JSON.stringify(data ?? {})
    return this.request<T>(endpoint, { method: "POST", body })
  }

  put<T>(endpoint: string, data?: unknown): Promise<T> {
    if (data instanceof FormData) {
      data.set("_method", "PUT")
      return this.post<T>(endpoint, data)
    }
    const body = JSON.stringify(data ?? {})
    return this.request<T>(endpoint, { method: "PUT", body })
  }

  patch<T>(endpoint: string, data?: unknown): Promise<T> {
    if (data instanceof FormData) {
      data.set("_method", "PATCH")
      return this.post<T>(endpoint, data)
    }
    const body = JSON.stringify(data ?? {})
    return this.request<T>(endpoint, { method: "PATCH", body })
  }

  delete<T>(endpoint: string): Promise<T> {
    return this.request<T>(endpoint, { method: "DELETE" })
  }

  /**
   * Triggers a browser download for an authenticated route.
   */
  async download(endpoint: string, filename?: string) {
    const headers: HeadersInit = {
      Accept: "application/octet-stream",
    }

    if (this.token) {
      (headers as Record<string, string>)["Authorization"] = `Bearer ${this.token}`
    }

    const response = await fetch(`${this.getApiBaseUrl()}${endpoint}`, {
      method: "GET",
      headers,
    })

    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: "Failed to download file" }))
      throw error as ApiError
    }

    const blob = await response.blob()
    const url = window.URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url

    if (filename) {
      link.setAttribute("download", filename)
    } else {
      // Try to get filename from Content-Disposition
      const disposition = response.headers.get("Content-Disposition")
      if (disposition && disposition.indexOf("filename=") !== -1) {
        const filenameRegex = /filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/
        const matches = filenameRegex.exec(disposition)
        if (matches != null && matches[1]) {
          link.setAttribute("download", matches[1].replace(/['"]/g, ""))
        }
      }
    }

    document.body.appendChild(link)
    link.click()
    link.parentNode?.removeChild(link)
    window.URL.revokeObjectURL(url)
  }
}

export const api = ApiClient.getInstance()
