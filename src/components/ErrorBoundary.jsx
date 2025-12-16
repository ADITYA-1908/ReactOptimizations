import React from "react"

class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props)
        this.state = { hasError: false }
    }

    static getDerivedStateFromError(error) {
        return { hasError: true }
    }

    componentDidCatch(error, errorInfo) {
        console.error("Error caught by ErrorBoundary:", error, errorInfo)
    }

    render() {
        if (this.state.hasError) {
            return (
                <div className="max-w-sm bg-red-50 border border-red-200 rounded-xl p-6 text-center">
                    <h2 className="text-lg font-bold text-red-600 mb-2">
                        Something went wrong
                    </h2>
                    <p className="text-sm text-red-500">
                        Unable to load job details.
                    </p>
                </div>
            )
        }

        return this.props.children
    }
}

export default ErrorBoundary
