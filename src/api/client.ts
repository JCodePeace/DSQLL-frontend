import axios from 'axios'

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? '/api'
})

// Backend errors have the body { error: { code, message } }; falls back to the axios message.
export function errorMessage(error: unknown): string {
  if (axios.isAxiosError<{ error?: { message?: string } }>(error)) {
    return error.response?.data?.error?.message ?? error.message
  }
  return String(error)
}

// The backend error code, or the HTTP status when the body has none (e.g. a proxy 429).
export function errorCode(error: unknown): string | undefined {
  if (axios.isAxiosError<{ error?: { code?: string } }>(error)) {
    return error.response?.data?.error?.code ?? error.response?.status?.toString()
  }
  return undefined
}
