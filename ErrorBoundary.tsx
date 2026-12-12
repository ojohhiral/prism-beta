import { Component } from "react";
import type { ErrorInfo, ReactNode } from "react";

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, message: "" };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error?.message || "An unexpected error occurred.",
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Application ErrorBoundary caught:", error, info.componentStack);
  }

  private handleReload = () => {
    window.location.reload();
  };

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <div className="min-h-dvh bg-[#0D2F2B] text-[#EEF5F2] flex items-center justify-center p-6">
        <div className="max-w-md w-full rounded-2xl bg-[#08201E] border border-[#18423D] border-t-2 border-t-[#DF7C5B] p-6 sm:p-8 space-y-4">
          <h1 className="font-serif text-xl font-semibold text-[#EEF5F2]">
            Something interrupted OJOH Prism
          </h1>
          <p className="text-sm text-[#9AB9B2] leading-relaxed">
            Your session hit an unexpected snag. Reloading usually clears it right away.
          </p>
          <button
            type="button"
            onClick={this.handleReload}
            className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#D2FE52] hover:bg-[#DCFF70] text-[#071D1B] font-semibold text-sm transition-colors cursor-pointer"
          >
            Reload OJOH Prism
          </button>
        </div>
      </div>
    );
  }
}
