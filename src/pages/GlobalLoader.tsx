import { Loader2 } from "lucide-react";

const GlobalLoader: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#F8F9FF] flex flex-col items-center justify-center p-6 text-slate-900">
      <div className="w-full max-w-md text-center space-y-6 animate-in fade-in duration-700">
        {/* Minimal Visual Section */}
        <div className="flex justify-center">
          <div className="relative bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex items-center justify-center">
            <Loader2
              className="w-10 h-10 text-[#5B50F2] animate-spin"
              strokeWidth={2}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default GlobalLoader;
