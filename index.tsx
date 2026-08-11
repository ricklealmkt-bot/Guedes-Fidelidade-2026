
import React, { Component, ReactNode } from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error?: Error;
}

class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error("Uncaught error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-6 text-center">
          <div className="w-16 h-16 bg-[#fecb0a] rounded-full flex items-center justify-center text-black text-2xl font-black mb-4">
            !
          </div>
          <h1 className="text-2xl font-bold uppercase mb-2">Guedes Fidelidade</h1>
          <p className="text-gray-400 max-w-md text-sm mb-6">
            Ocorreu um erro ao carregar os dados. Clique abaixo para reiniciar o sistema.
          </p>
          <button
            onClick={() => {
              localStorage.removeItem('guedes_fidelidade_data');
              window.location.reload();
            }}
            className="bg-[#fecb0a] text-black font-black px-6 py-3 rounded-2xl uppercase tracking-wider text-sm hover:brightness-110"
          >
            Recarregar Aplicativo
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </React.StrictMode>
);
