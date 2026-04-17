import { AlertTriangle, Home, RefreshCcw } from "lucide-react";

const GlobalErrorPage: React.FC = () => {
  const handleReload = () => {
    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-[#F8F9FF] flex flex-col items-center justify-center p-6 text-slate-900">
      <div className="w-full max-w-2xl text-center space-y-10 animate-in fade-in zoom-in-95 duration-500">
        {/* Visual Identity Section */}
        <div className="relative inline-flex items-center justify-center">
          <div className="absolute inset-0 bg-[#5B50F2]/10 rounded-full blur-3xl scale-150 animate-pulse"></div>
          <div className="relative bg-white p-8 rounded-[40px] shadow-2xl border border-white/50 ring-1 ring-slate-100">
            <AlertTriangle
              className="w-20 h-20 text-[#5B50F2]"
              strokeWidth={1.5}
            />
          </div>
        </div>

        {/* Messaging Section */}
        <div className="space-y-4 px-4">
          <h1 className="text-4xl md:text-6xl font-black text-[#2D2B70] tracking-tight leading-tight">
            Something's not <br />
            quite right.
          </h1>
          <p className="text-lg md:text-xl text-slate-500 max-w-lg mx-auto leading-relaxed font-medium">
            An unexpected error occurred. We've been notified, but you can try
            refreshing the page or going back home.
          </p>
        </div>

        {/* Action Button Group */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-5 pt-4">
          <button
            onClick={handleReload}
            className="w-full sm:w-auto px-10 py-5 bg-[#5B50F2] text-white rounded-3xl font-bold text-lg shadow-xl shadow-[#5B50F2]/30 hover:bg-[#3F3D8F] hover:shadow-[#3F3D8F]/40 transition-all hover:-translate-y-1 active:translate-y-0 flex items-center justify-center gap-3 group"
          >
            <RefreshCcw className="w-5 h-5 group-hover:rotate-180 transition-transform duration-700" />
            Refresh Page
          </button>

          <button
            onClick={() => (window.location.href = "/")}
            className="w-full sm:w-auto px-10 py-5 bg-white text-[#2D2B70] border-2 border-slate-100 rounded-3xl font-bold text-lg hover:border-[#5B50F2]/30 hover:bg-slate-50 transition-all flex items-center justify-center gap-3"
          >
            <Home className="w-5 h-5" />
            Back to Home
          </button>
        </div>

        {/* Minimal Footer */}
        <div className="pt-12 flex items-center justify-center border-t border-slate-200/60 max-w-xs mx-auto">
          <a
            href="#"
            className="text-sm font-bold text-slate-400 hover:text-slate-600 transition-colors"
          >
            Check System Status
          </a>
        </div>
      </div>
    </div>
  );
};

export default GlobalErrorPage;
