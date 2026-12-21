import { Check, Info, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function ToastContainer() {
  const { toasts, dismissToast } = useApp();

  return (
    <div
      aria-live="polite"
      aria-atomic="false"
      className="fixed bottom-5 right-5 z-[90] flex flex-col gap-2 pointer-events-none max-w-sm w-[calc(100vw-2.5rem)]"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="pointer-events-auto flex items-center gap-3 bg-[#171916] text-[#F7F6F1] px-4 py-3 border border-[#2F332C] shadow-lg text-sm page-enter"
        >
          {toast.variant === 'info' ? (
            <Info className="w-4 h-4 text-[#D27BA9] shrink-0" aria-hidden="true" />
          ) : (
            <Check className="w-4 h-4 text-[#76966D] shrink-0" aria-hidden="true" />
          )}
          <span className="flex-1 leading-snug">{toast.text}</span>
          <button
            type="button"
            onClick={() => dismissToast(toast.id)}
            aria-label="Dismiss notification"
            className="text-[#A8ACA3] hover:text-[#F7F6F1] p-0.5 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      ))}
    </div>
  );
}
