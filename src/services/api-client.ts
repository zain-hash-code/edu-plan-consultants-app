/**
 * Axios instance wired to the EPC production API.
 *
 * Base URL:   https://api.epcsecure.in/api/v1   (set via NEXT_PUBLIC_API_URL)
 * Auth:       Public GETs require no key. Protected endpoints (forms, WhatsApp)
 *             require `X-API-KEY` header → set via NEXT_PUBLIC_API_KEY.
 *             Student Portal endpoints require `Authorization: Bearer <token>`.
 *
 * Standard response envelope (from documentation):
 *   { status: true, message: "...", data: { ... } }
 *   { status: false, message: "...", errors: { ... } }
 */

import axios, {
  type AxiosInstance,
  type AxiosResponse,
  type InternalAxiosRequestConfig,
} from 'axios'

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'https://api.epcsecure.in/api/v1'
const API_KEY = process.env.NEXT_PUBLIC_API_KEY ?? ''

const apiClient: AxiosInstance = axios.create({
  baseURL: API_URL,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
  timeout: 15_000,
})

// ─── Request interceptor ──────────────────────────────────────────────────────
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // Attach frontend API key for protected endpoints. Public GETs don't need it
    // but sending it doesn't hurt either.
    if (API_KEY && config.headers) {
      config.headers['X-API-KEY'] = API_KEY
    }
    return config
  },
  (error: unknown) => Promise.reject(error),
)

// ─── Response interceptor ─────────────────────────────────────────────────────
apiClient.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error: unknown) => {
    if (axios.isAxiosError(error)) {
      const message =
        (error.response?.data as { message?: string })?.message ??
        error.message ??
        'An unexpected error occurred'
      return Promise.reject(new Error(message))
    }
    return Promise.reject(error)
  },
)

/** Standard EPC API envelope.
 *  Both `success` (new) and `status` (old) are accepted so a server-side
 *  envelope-key flip doesn't break the frontend mid-deploy. */
export interface ApiEnvelope<T> {
  success?: boolean
  status?: boolean
  message: string
  data: T
}

/** List response — covers paginated endpoints. */
export interface ApiListData<T> {
  items: T[]
  pagination?: {
    current_page: number
    per_page: number
    total: number
    last_page: number
  }
  filters?: Record<string, unknown>
}

/** Thin helper that unwraps the `data` envelope for GET requests. */
export async function apiGet<T>(path: string, params?: Record<string, unknown>): Promise<T> {
  const res = await apiClient.get<ApiEnvelope<T>>(path, { params })
  const ok = res.data?.success ?? res.data?.status
  if (!ok) {
    throw new Error(res.data?.message ?? 'API request failed')
  }
  return res.data.data
}

/** Thin helper that unwraps the `data` envelope for POST requests. */
export async function apiPost<T>(path: string, body: Record<string, unknown>): Promise<{ data: T; message: string }> {
  const res = await apiClient.post<ApiEnvelope<T>>(path, body)
  const ok = res.data?.success ?? res.data?.status
  if (!ok) {
    throw new Error(res.data?.message ?? 'Request failed')
  }
  return { data: res.data.data, message: res.data.message }
}

export { apiClient }
