import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    console.error('ErrorBoundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-[60vh] flex flex-col items-center justify-center px-6 text-center">
          <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <span className="text-2xl">⚠️</span>
          </div>
          <h2 className="text-2xl font-sans font-light mb-3">Something went wrong</h2>
          <p className="text-gray-400 text-sm font-body mb-8 max-w-sm">
            An unexpected error occurred. Please try refreshing the page.
          </p>
          <div className="flex gap-4">
            <button
              onClick={() => this.setState({ hasError: false, error: null })}
              className="border border-dark px-8 py-3 text-xs tracking-widest uppercase font-body hover:bg-dark hover:text-white transition-all"
            >
              Try Again
            </button>
            <button
              onClick={() => window.location.href = '/'}
              className="bg-dark text-white px-8 py-3 text-xs tracking-widest uppercase font-body hover:bg-gray-800 transition-colors"
            >
              Go Home
            </button>
          </div>
          {process.env.NODE_ENV === 'development' && this.state.error && (
            <details className="mt-8 text-left max-w-2xl w-full">
              <summary className="text-xs text-gray-400 cursor-pointer font-body">Error details</summary>
              <pre className="mt-2 p-4 bg-gray-100 text-xs overflow-auto font-mono text-red-600">
                {this.state.error.toString()}
              </pre>
            </details>
          )}
        </div>
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundary;
