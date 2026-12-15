import { Component, type ErrorInfo, type ReactNode } from 'react';

interface AnalyticsErrorBoundaryProps {
  children: ReactNode;
  fallbackLabel?: string;
}

interface AnalyticsErrorBoundaryState {
  hasError: boolean;
}

export class AnalyticsErrorBoundary extends Component<
  AnalyticsErrorBoundaryProps,
  AnalyticsErrorBoundaryState
> {
  constructor(props: AnalyticsErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): AnalyticsErrorBoundaryState {
    return { hasError: true };
  }

  override componentDidCatch(_error: Error, _errorInfo: ErrorInfo) {
    // Error boundary prevents runtime analytics issues from interrupting the Apps store view
  }

  override render() {
    if (this.state.hasError) {
      return (
        <div
          role="status"
          className="mt-5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface-muted)] px-4 py-3 text-xs text-[var(--ink-muted)] flex items-center justify-between gap-2"
        >
          <span>{this.props.fallbackLabel ?? 'Live analytics temporarily unavailable.'}</span>
          <button
            type="button"
            onClick={() => this.setState({ hasError: false })}
            className="px-2.5 py-1 rounded-md bg-[var(--bg-surface)] border border-[var(--border-hairline)] text-[var(--ink-primary)] font-semibold cursor-pointer"
          >
            Retry
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
