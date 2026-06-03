import React from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, RotateCcw } from 'lucide-react';
import { motion } from 'motion/react';

interface ErrorBoundaryProps {
  children: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('[AUVIA_ERROR]', error, errorInfo);
  }

  handleRetry = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center px-6 py-24 bg-background text-foreground">
          <motion.div
            initial={{ scale: 0.9, opacity: 0, rotate: -3 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 120 }}
            className="relative max-w-3xl w-full p-20 md:p-32 border-8 border-foreground bg-background shadow-[40px_40px_0px_0px_rgba(0,0,0,0.1)] text-center"
          >
            {/* Corner Accents */}
            <div className="absolute -top-6 -left-6 w-24 h-24 border-t-8 border-l-8 border-accent" />
            <div className="absolute -bottom-6 -right-6 w-24 h-24 border-b-8 border-r-8 border-accent" />

            <div className="w-40 h-40 bg-accent flex items-center justify-center mb-16 mx-auto -rotate-12 border-8 border-foreground shadow-[15px_15px_0px_0px_rgba(0,0,0,0.1)]">
              <AlertTriangle size={80} className="text-background" />
            </div>

            <h1 className="text-8xl md:text-[12rem] font-display mb-12 tracking-tighter leading-[0.75] uppercase font-extrabold">
              SYSTEM<br /><span className="text-accent">ERROR</span>
            </h1>

            <p className="font-mono text-[11px] text-foreground/60 mb-20 tracking-[0.6em] uppercase max-w-md mx-auto leading-loose font-extrabold">
              {this.state.error?.message || 'AN UNEXPECTED ERROR HAS OCCURRED IN THE APPLICATION.'}
            </p>

            <div className="flex flex-col sm:flex-row gap-8">
              <button
                onClick={this.handleRetry}
                className="group relative flex-1 bg-foreground text-background font-display text-4xl md:text-6xl py-12 tracking-tighter overflow-hidden uppercase font-extrabold border-4 border-foreground hover:border-accent shadow-[20px_20px_0px_0px_rgba(0,0,0,0.1)]"
              >
                <span className="relative z-10 flex items-center justify-center">
                  <RotateCcw size={36} className="mr-6" />
                  RETRY
                </span>
                <div className="absolute inset-0 bg-accent translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-out" />
              </button>

              <Link
                to="/"
                className="group relative flex-1 bg-accent text-background font-display text-4xl md:text-6xl py-12 tracking-tighter overflow-hidden uppercase font-extrabold border-4 border-accent hover:border-foreground shadow-[20px_20px_0px_0px_rgba(0,0,0,0.1)] text-center"
              >
                <span className="relative z-10">RETURN_HOME</span>
                <div className="absolute inset-0 bg-foreground translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-out" />
              </Link>
            </div>
          </motion.div>
        </div>
      );
    }

    return this.props.children;
  }
}
