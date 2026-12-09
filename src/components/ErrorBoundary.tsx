import React, { Component, ErrorInfo, ReactNode } from 'react';
import { ShieldAlert, RefreshCcw } from 'lucide-react';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error in React component:', error, errorInfo);
  }

  private handleReset = () => {
    this.setState({ hasError: false, error: null });
    window.location.reload();
  };

  private handleClearTeamAndReset = () => {
    try {
      localStorage.removeItem('megalocker-team-save');
    } catch {
      // Ignore errors clearing localStorage during reset; proceed with reload
    }
    this.setState({ hasError: false, error: null });
    window.location.reload();
  };

  private handleCopyError = () => {
    if (this.state.error) {
      const details = `Error: ${this.state.error.message}\n\nStack:\n${this.state.error.stack || 'No stack trace'}\n\nLocation: ${window.location.href}`;
      navigator.clipboard.writeText(details);
    }
  };

  public render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4 sm:p-6 text-center">
          <div className="w-20 h-20 bg-destructive/10 rounded-full flex items-center justify-center mb-6 shadow-lg shadow-destructive/10">
            <ShieldAlert className="w-10 h-10 text-destructive" />
          </div>
          <h1 className="font-display text-2xl font-bold mb-2 text-white">¡Ups! Algo salió mal.</h1>
          <p className="text-muted-foreground mb-6 max-w-md text-sm">
            Un error inesperado causó que esta pantalla dejara de funcionar.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 mb-6">
            <button
              onClick={this.handleReset}
              aria-label="Recargar aplicación"
              className="flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground rounded-xl font-bold hover:bg-primary/90 transition-colors text-sm cursor-pointer shadow-md"
            >
              <RefreshCcw size={16} />
              Recargar Aplicación
            </button>
            <button
              onClick={this.handleClearTeamAndReset}
              aria-label="Limpiar equipo guardado y recargar"
              className="flex items-center gap-2 px-4 py-2.5 bg-white/10 hover:bg-white/15 text-slate-200 border border-white/10 rounded-xl font-semibold transition-colors text-sm cursor-pointer"
              title="Borra la partida temporal del equipo en caso de que esté corrupta y recarga"
            >
              Limpiar Equipo Guardado
            </button>
          </div>
          
          {this.state.error && (
            <div className="mt-4 p-4 bg-[#090d16] border border-red-500/30 rounded-xl text-left overflow-auto max-w-2xl w-full text-xs font-mono shadow-2xl">
              <div className="flex items-center justify-between pb-2 mb-2 border-b border-white/10">
                <span className="font-bold text-red-400">Detalles Técnicos del Error:</span>
                <button
                  onClick={this.handleCopyError}
                  aria-label="Copiar error al portapapeles"
                  className="px-2 py-1 bg-white/10 hover:bg-white/20 text-white rounded text-[11px] font-sans font-medium transition-colors cursor-pointer"
                >
                  Copiar Error
                </button>
              </div>
              <p className="font-bold text-red-300 mb-2 whitespace-pre-wrap">{this.state.error.message}</p>
              {this.state.error.stack && (
                <pre className="text-slate-400 text-[10px] whitespace-pre-wrap overflow-x-auto max-h-48 scrollbar-thin">
                  {this.state.error.stack}
                </pre>
              )}
            </div>
          )}
        </div>
      );
    }

    return this.props.children;
  }
}
