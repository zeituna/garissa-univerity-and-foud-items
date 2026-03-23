import { motion, AnimatePresence } from 'framer-motion'

export default function ConfirmModal({ isOpen, onConfirm, onCancel, title, message, confirmLabel = 'Delete', danger = true }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            className="absolute inset-0 bg-black/40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onCancel}
          />
          <motion.div
            className="relative bg-white rounded-2xl shadow-xl p-6 w-full max-w-sm z-10"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          >
            <h3 className="text-lg font-semibold text-gray-900 mb-2">{title}</h3>
            <p className="text-sm text-gray-600 mb-6">{message}</p>
            <div className="flex gap-3 justify-end">
              <button onClick={onCancel} className="btn-outline text-sm py-2 px-4">Cancel</button>
              <button
                onClick={onConfirm}
                className={`text-sm py-2 px-4 rounded-lg font-medium transition-colors ${danger ? 'btn-danger' : 'btn-primary'}`}
              >
                {confirmLabel}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
