import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { CartIcon } from "@/components/icons";
import { CartSidebar } from "@/components/cart-sidebar";
import type { CartItem } from "@shared/schema";

interface MobileCartProps {
  items: CartItem[];
  total: number;
  itemCount: number;
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemove: (productId: string) => void;
  onCheckout: () => void;
}

export function MobileCart({
  items,
  total,
  itemCount,
  onUpdateQuantity,
  onRemove,
  onCheckout,
}: MobileCartProps) {
  const [open, setOpen] = useState(false);

  const handleCheckout = () => {
    setOpen(false);
    onCheckout();
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          size="lg"
          className="fixed bottom-6 right-6 z-50 h-14 w-14 rounded-full bg-gradient-to-r from-neon-purple to-neon-blue shadow-lg shadow-neon-purple/30 lg:hidden"
          data-testid="button-mobile-cart"
        >
          <CartIcon className="h-6 w-6" />
          {itemCount > 0 && (
            <span className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-neon-green text-xs font-bold text-black">
              {itemCount}
            </span>
          )}
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-full max-w-md p-0">
        <CartSidebar
          items={items}
          total={total}
          onUpdateQuantity={onUpdateQuantity}
          onRemove={onRemove}
          onCheckout={handleCheckout}
        />
      </SheetContent>
    </Sheet>
  );
}
