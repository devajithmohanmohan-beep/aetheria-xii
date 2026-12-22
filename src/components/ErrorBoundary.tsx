import React, { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  /** Optional label shown in the fallback. */
  label?: string;
  /** Optional children to render on error instead of the default fallback. */
  fallback?: ReactNode;
  children: ReactNode;
}

interface State {
  hasError: boolean;
  message: string;
}

/**
 * Graceful fallback so a single failing scene or component does not blank the
 * whole app. Wrap heavy routes (3D scenes, video library, chapter pages) with
 * this boundary.
 */
export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false, message: '' };

  static getDerivedStateFromError(err: unknown): State {
    const message = err instanceof Error ? err.message : String(err);
    return { hasError: true, message };
  }

  componentDidCatch(err: Error, info: ErrorInfo): void {
    // eslint-disable-next-line no-console
    console.error('[Aetheria ErrorBoundary]', err, info.componentStack);
  }

  reset = (): void => this.setState({ hasError: false, message: '' });

  render(): ReactNode {
    if (this.state.hasError) {
      if (this.props.fallback) return this.props.fallback;
      return (
        <div
          role="alert"
          style={{
            margin: '24px auto',
            maxWidth: 560,
            padding: '20px 22px',
            borderRadius: 16,
            background: 'rgba(15, 23, 42, 0.7)',
            border: '1px solid rgba(248, 113, 113, 0.35)',
            color: '#f8fafc',
            textAlign: 'center',
          }}
        >
          <h2 style={{ margin: '0 0 8px', fontSize: 18 }}>Something went wrong</h2>
          <p style={{ margin: '0 0 14px', fontSize: 13, color: '#cbd5e1' }}>
            {this.props.label ? `${this.props.label}: ` : ''}
            {this.state.message || 'An unexpected error occurred.'}
          </p>
          <button
            type="button"
            onClick={this.reset}
            style={{
              padding: '8px 14px',
              borderRadius: 10,
              border: '1px solid rgba(56, 189, 248, 0.4)',
              background: 'rgba(56, 189, 248, 0.12)',
              color: '#e0f2fe',
              cursor: 'pointer',
            }}
          >
            Try again
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}