import { useCallback, useState } from 'react'

export type FetchStatus = 'idle' | 'loading' | 'success' | 'error'

export type FetchState<T> = {
  status: FetchStatus
  data: T
  error: string | null
}

export function useFetchState<T>(initialData: T) {
  const [state, setState] = useState<FetchState<T>>({
    status: 'idle',
    data: initialData,
    error: null
  })

  const setLoading = useCallback(() => {
    setState((prev) => ({ ...prev, status: 'loading', error: null }))
  }, [])

  const setSuccess = useCallback((data: T) => {
    setState({ status: 'success', data, error: null })
  }, [])

  const setError = useCallback((message: string) => {
    setState((prev) => ({ ...prev, status: 'error', error: message }))
  }, [])

  return { state, setLoading, setSuccess, setError }
}
