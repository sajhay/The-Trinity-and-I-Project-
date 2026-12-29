import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    errorMessage: '',
  };

  public static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      errorMessage: error.message || 'An unexpected error occurred.',
    };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Application ErrorBoundary caught:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#5E1D07] text-[#FFF6EC] flex items-center justify-center px-6 py-20">
          <div className="max-w-lg w-full rounded-2xl border border-[#529B6B]/45 bg-[#173B2C] p-8 md:p-10 shadow-lg">
            <p className="text-xs tracking-[0.2em] uppercase text-[#93D3A3] mb-3">
              Application Notice
            </p>
            <h1 className="font-display-sora font-bold text-3xl text-[#FFF6EC] mb-4">
              Something interrupted this view.
            </h1>
            <p className="text-sm text-[#D7EAD9] leading-relaxed mb-6">
              Please reload the page or return to the homepage. If you are an
              administrator, ensure you are signed in with a verified admin
              account.
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="px-5 py-2.5 rounded-xl bg-[#F07824] text-white text-sm font-medium hover:bg-[#D96414] transition-colors cursor-pointer"
              >
                Reload Page
              </button>
              <a
                href="/"
                className="px-5 py-2.5 rounded-xl border border-[#529B6B]/55 text-sm font-medium text-[#FFF6EC] hover:bg-[#245C42] transition-colors"
              >
                Return Home
              </a>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
