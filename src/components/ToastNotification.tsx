import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Heart, X, ShoppingCart } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const ToastNotification: React.FC = () => {
  const { toast, dismissToast, setIsCartOpen } = useShop();

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          key={toast.id}
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.96 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-6 right-4 sm:right-6 z-50 max-w-sm w-[calc(100%-2rem)] bg-[#17191D] text-white rounded-xl border border-white/15 shadow-2xl p-3.5 flex items-center justify-between gap-3"
        >
          <div className="flex items-start gap-2.5 min-w-0">
            {toast.type === 'favorite' ? (
              <Heart className="w-5 h-5 fill-[#D9252A] text-[#D9252A] shrink-0 mt-0.5" aria-hidden="true" />
            ) : (
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
            )}
            <div className="min-w-0">
              <p className="text-xs font-extrabold text-white truncate">{toast.title}</p>
              {toast.subtitle && (
                <p className="text-[11px] text-slate-300 truncate mt-0.5">{toast.subtitle}</p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {toast.type === 'cart' && (
              <button
                type="button"
                onClick={() => {
                  dismissToast();
                  setIsCartOpen(true);
                }}
                className="px-2.5 py-1.5 rounded-lg bg-[#D9252A] hover:bg-[#B81D22] text-white text-[11px] font-extrabold inline-flex items-center gap-1 cursor-pointer"
              >
                <ShoppingCart className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Ver</span>
              </button>
            )}
            <button
              type="button"
              onClick={dismissToast}
              className="p-1 text-slate-400 hover:text-white cursor-pointer"
              aria-label="Fechar notificação"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

