import { Component, type ErrorInfo, type ReactNode } from 'react'

type ErrorBoundaryProps = {
  children: ReactNode
  fallback?: ReactNode
  onError?: (error: Error, info: ErrorInfo) => void
}

type ErrorBoundaryState = {
  hasError: boolean
  error?: Error
}

class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    this.props.onError?.(error, info)
  }

  render() {
    const { children, fallback } = this.props
    const { hasError, error } = this.state

    if (hasError) {
      if (fallback) return fallback
      return (
        <div className="panel admin-error" style={{ padding: '4rem 2rem', textAlign: 'center' }}>
          <p className="eyebrow">Exception</p>
          <h3>Something went wrong</h3>
          {error?.message ? <p className="lede" style={{ opacity: 0.7 }}>{error.message}</p> : null}
          <button 
            className="solid" 
            style={{ marginTop: '2rem' }}
            onClick={() => this.setState({ hasError: false, error: undefined })}
          >
            Try again
          </button>
        </div>
      )
    }

    return children
  }
}

export default ErrorBoundary
