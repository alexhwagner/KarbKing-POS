import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ShoppingCart } from "lucide-react";
import type { Product } from "@shared/schema";

interface CartToastProps {
  product: Product | null;
  onClose: () => void;
}

export function CartToast({ product, onClose }: CartToastProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (product) {
      setIsVisible(true);
      const timer = setTimeout(() => {
        setIsVisible(false);
        setTimeout(onClose, 300);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [product, onClose]);

  return (
    <AnimatePresence>
      {isVisible && product && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ duration: 0.2 }}
          className="fixed bottom-20 left-1/2 z-50 -translate-x-1/2 lg:bottom-6"
          data-testid="toast-cart-add"
        >
          <div className="flex items-center gap-3 rounded-lg border border-neon-green/30 bg-card px-4 py-3 shadow-lg shadow-neon-green/10">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-neon-green/20">
              <Check className="h-4 w-4 text-neon-green" />
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-medium text-foreground">
                Adicionado ao carrinho
              </span>
              <span className="text-xs text-muted-foreground">
                {product.name}
              </span>
            </div>
            <ShoppingCart className="ml-2 h-4 w-4 text-neon-green" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
