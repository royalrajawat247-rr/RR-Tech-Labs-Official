import React, { Component, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
  fallbackTitle?: string;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('[ErrorBoundary caught error]:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-[320px] flex flex-col items-center justify-center p-6 bg-black text-white rounded-2xl border border-red-500/30 text-center space-y-3">
          <div className="w-12 h-12 rounded-full bg-red-500/20 border border-red-500/40 flex items-center justify-center text-red-400 font-bold text-lg">
            !
          </div>
          <h3 className="text-lg font-display font-bold text-red-200">
            {this.props.fallbackTitle || '3D Viewport or Component Render Notice'}
          </h3>
          <p className="text-xs text-gray-400 max-w-md">
            {this.state.error?.message || 'Recovered safely from WebGL / rendering exception.'}
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="px-4 py-2 rounded-xl bg-sky-500/20 border border-sky-400/40 text-sky-200 text-xs font-semibold hover:bg-sky-500/30 transition-colors cursor-pointer"
          >
            Reload Studio View
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
