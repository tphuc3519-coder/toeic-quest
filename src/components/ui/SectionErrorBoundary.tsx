import React from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

interface SectionErrorBoundaryProps {
  resetKey?: string;
  children: React.ReactNode;
}

interface SectionErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class SectionErrorBoundary extends React.Component<
  SectionErrorBoundaryProps,
  SectionErrorBoundaryState
> {
  constructor(props: SectionErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: unknown): SectionErrorBoundaryState {
    return {
      hasError: true,
      message: error instanceof Error ? error.message : 'Lỗi hiển thị không mong muốn',
    };
  }

  componentDidUpdate(prevProps: SectionErrorBoundaryProps): void {
    if (prevProps.resetKey !== this.props.resetKey && this.state.hasError) {
      this.setState({ hasError: false, message: '' });
    }
  }

  render(): React.ReactNode {
    if (this.state.hasError) {
      return (
        <div className="mx-auto max-w-lg rounded-2xl border border-amber-500/30 bg-white p-6 text-center shadow-sm dark:bg-slate-900">
          <AlertTriangle className="mx-auto h-8 w-8 text-amber-500" />
          <h2 className="mt-2 text-base font-bold text-slate-900 dark:text-white">
            Mục này vừa gặp sự cố nhỏ trên trình duyệt
          </h2>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {this.state.message}
          </p>
          <button
            type="button"
            onClick={() => this.setState({ hasError: false, message: '' })}
            className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white hover:bg-indigo-500"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Tải lại mục này
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
