import { CheckCircle2 } from 'lucide-react'

export default function Toast({ toast, onAction }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 bottom-5 z-[60] flex justify-center px-4"
    >
      {toast && (
        <div className="pointer-events-auto animate-fade-up flex items-center gap-3 rounded-lg bg-stone-950 px-4 py-3 text-sm text-white shadow-xl">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
          <span>{toast.message}</span>
          {toast.action && (
            <button
              type="button"
              onClick={onAction}
              className="ml-1 font-semibold text-amber-300 underline-offset-2 hover:underline"
            >
              {toast.action}
            </button>
          )}
        </div>
      )}
    </div>
  )
}
