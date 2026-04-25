import type { ModalProps } from "../types";
export const Modal = ({ isOpen, onClose, children }: ModalProps) => {
  void onClose;
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[85vh] overflow-hidden flex flex-col animate-in fade-in zoom-in duration-200">
        {children}
      </div>
    </div>
  );
};
