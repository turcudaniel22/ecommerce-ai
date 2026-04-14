export function getErrorMessage(error: unknown, fallback: string): string {
  if (typeof error === 'string') return error
  if (error && typeof error === 'object') {
    const maybe = error as { message?: unknown; response?: { data?: unknown } }
    const responseData = maybe.response?.data
    if (typeof responseData === 'string') return responseData
    if (responseData && typeof responseData === 'object' && 'message' in responseData) {
      const message = (responseData as { message?: unknown }).message
      if (typeof message === 'string') return message
    }
    if (typeof maybe.message === 'string') return maybe.message
  }
  return fallback
}