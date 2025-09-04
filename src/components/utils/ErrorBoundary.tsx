import React from 'react';

type ErrorBoundaryState = {
  hasError: boolean;
};

export default class ErrorBoundary extends React.Component<
  React.PropsWithChildren,
  ErrorBoundaryState
> {
  constructor(props: any) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    // Update state so the next render shows fallback UI
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Uncaught error:', error?.message, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex h-screen w-screen items-center justify-center bg-gradient-to-r from-[#e9ecef] from-[50%] to-[#f3f4f7] to-[50%]">
          <div className="grid h-[500px] min-w-[800px] grid-cols-1 overflow-hidden rounded-xl bg-white sm:grid-cols-2">
            {/* Login form container */}
            <div className="flex flex-col items-center justify-center gap-5 bg-white p-20">
              <div className="flex flex-col gap-2">
                <h2 className="text-2xl font-bold">Something went wrong 😔</h2>
                <div className="flex flex-col gap-2">
                  <span className="text-text-secondary text-sm">
                    Please try refreshing the page or go back home.
                  </span>
                </div>
              </div>
              <a
                href="/dashboard"
                className="w-80 cursor-pointer rounded-md border border-[#e5e7eb] bg-white px-4 py-2 text-center text-xs"
              >
                Back Home
              </a>
            </div>

            {/* Login image container */}
            <div className="bg-brand-blue relative order-first flex items-center justify-center sm:order-last">
              <div className="absolute left-[-25px] h-[50px] w-[50px] rounded-full bg-white p-2 shadow-2xl">
                <img alt="logo" src="images/logo/Logo-sm.svg" />
              </div>
              <img
                // className="h-[300px]"
                alt="login-image"
                src="images/misc/login.png"
              />
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
