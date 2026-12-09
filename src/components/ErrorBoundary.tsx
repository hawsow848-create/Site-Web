import { Component, type ErrorInfo, type ReactNode } from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import type { TranslationDictionary } from '../i18n/types';

interface ErrorBoundaryInnerProps {
  readonly children: ReactNode;
  readonly copy: TranslationDictionary['errorBoundary'];
}

interface ErrorBoundaryState {
  readonly hasError: boolean;
  readonly errorMessage: string | null;
}

class ErrorBoundaryInner extends Component<
  ErrorBoundaryInnerProps,
  ErrorBoundaryState
> {
  public constructor(props: ErrorBoundaryInnerProps) {
    super(props);
    this.state = {
      hasError: false,
      errorMessage: null,
    };
  }

  public static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error.message || null,
    };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    console.error('SIBICO ErrorBoundary:', error, errorInfo);
  }

  private handleReload = () => {
    window.location.href = '/';
  };

  public render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-[#F2F5F8] px-4 py-16">
          <div className="w-full max-w-lg rounded-lg border border-[#D9E2EC] bg-white p-8">
            <div className="flex items-center gap-3 text-[#102A43]">
              <AlertTriangle
                className="h-6 w-6 text-[#D5A33A]"
                aria-hidden="true"
              />
              <h1 className="font-display text-xl font-bold">
                {this.props.copy.title}
              </h1>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#486581]">
              {this.props.copy.description}
            </p>
            {this.state.errorMessage && (
              <p className="mt-4 rounded-md border border-[#D9E2EC] bg-[#F2F5F8] px-3 py-2 font-mono-tech text-xs text-[#486581]">
                {this.state.errorMessage}
              </p>
            )}
            <div className="mt-6">
              <button
                type="button"
                onClick={this.handleReload}
                className="inline-flex items-center gap-2 rounded-md bg-[#102A43] px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#168AAD]"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>{this.props.copy.reloadButton}</span>
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export function ErrorBoundary({ children }: { readonly children: ReactNode }) {
  const { t } = useLanguage();
  return (
    <ErrorBoundaryInner copy={t.errorBoundary}>{children}</ErrorBoundaryInner>
  );
}
