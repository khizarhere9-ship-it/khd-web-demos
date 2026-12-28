import React from 'react';
import { AlertTriangle } from 'lucide-react';

interface Props {
  industryName: string;
  children: React.ReactNode;
  fallbackAction?: React.ReactNode;
}

interface State {
  hasError: boolean;
}

export class IndustryErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-[60vh] flex-col items-center justify-center bg-[#0B0B0B] px-6 py-16 text-center text-[#F5F2EA]">
          <div className="flex h-12 w-12 items-center justify-center rounded-md border border-[#34312B] bg-[#151515] text-[#C9A45C]">
            <AlertTriangle className="h-6 w-6" aria-hidden="true" />
          </div>
          <h2 className="mt-4 sr-display text-3xl font-semibold">
            {this.props.industryName} could not load
          </h2>
          <p className="mt-2 max-w-md text-sm text-[#AAA69D]">
            An unexpected rendering issue occurred inside this isolated demo. The rest of KH Digital Showroom remains unaffected.
          </p>
          <div className="mt-6 flex gap-3">
            <button
              type="button"
              onClick={() => this.setState({ hasError: false })}
              className="rounded-sm bg-[#C9A45C] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#0B0B0B]"
            >
              Try Again
            </button>
            {this.props.fallbackAction}
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
