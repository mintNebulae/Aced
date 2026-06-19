export function AuthModal({ open, onClose }) {
  if (!open) return null

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-xl border border-slate-700 bg-slate-900 p-6 text-slate-100 shadow-2xl">
        <h2 className="text-xl font-semibold">Protected Section</h2>
        <p className="mt-3 text-sm text-slate-300">
          Login or Sign Up to access the comprehensive question sets.
        </p>
        <button
          type="button"
          onClick={onClose}
          className="mt-5 rounded-md border border-cyan-300 px-4 py-2 text-sm text-cyan-200"
        >
          Close
        </button>
      </div>
    </div>
  )
}
