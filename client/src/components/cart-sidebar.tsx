import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { PlusIcon, MinusIcon, TrashIcon, CartIcon, ReceiptIcon } from "@/components/icons";
import type { CartItem } from "@shared/schema";

interface CartSidebarProps {
  items: CartItem[];
  total: number;
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemove: (productId: string) => void;
  onCheckout: () => void;
}

export function CartSidebar({
  items,
  total,
  onUpdateQuantity,
  onRemove,
  onCheckout,
}: CartSidebarProps) {
  return (
    <Card className="flex h-full flex-col border-l-0 rounded-none lg:rounded-lg lg:border-l">
      <div className="flex items-center gap-3 border-b border-border p-4">
        <CartIcon className="h-5 w-5 text-neon-purple" />
        <h2 className="text-lg font-semibold" data-testid="text-cart-title">
          Carrinho
        </h2>
        {items.length > 0 && (
          <span className="ml-auto rounded-full bg-neon-purple px-2 py-0.5 text-xs font-medium text-white">
            {items.reduce((sum, item) => sum + item.quantity, 0)}
          </span>
        )}
      </div>

      {items.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-3 p-6 text-center">
          <CartIcon className="h-12 w-12 text-muted-foreground/50" />
          <p className="text-sm text-muted-foreground" data-testid="text-cart-empty">
            Carrinho vazio
          </p>
          <p className="text-xs text-muted-foreground/70">
            Clique em um produto para adicionar
          </p>
        </div>
      ) : (
        <>
          <ScrollArea className="flex-1">
            <div className="flex flex-col gap-2 p-4">
              {items.map((item) => (
                <div
                  key={item.product.id}
                  className="flex items-center gap-3 rounded-lg bg-muted/50 p-3"
                  data-testid={`cart-item-${item.product.id}`}
                >
                  <div className="min-w-0 flex-1">
                    <p
                      className="truncate text-sm font-medium"
                      data-testid={`text-cart-item-name-${item.product.id}`}
                    >
                      {item.product.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      R$ {item.product.price.toFixed(2)} cada
                    </p>
                  </div>
                  <div className="flex items-center gap-1">
                    <Button
                      size="icon"
                      variant="ghost"
                      className="h-7 w-7"
                      onClick={() =>
                        onUpdateQuantity(item.product.id, item.quantity - 1)
                      }
                      data-testid={`button-decrease-${item.product.id}`}
                    >
                      <MinusIcon className="h-3 w-3" />
                    </Button>
                    <span
                      className="w-8 text-center text-sm font-medium"
                      data-testid={`text-quantity-${item.product.id}`}
                    >
                      {item.quantity}
                    </span>
                    <Button
                      size="icon"
                      variant="ghost"
                      className="h-7 w-7"
                      onClick={() =>
                        onUpdateQuantity(item.product.id, item.quantity + 1)
                      }
                      data-testid={`button-increase-${item.product.id}`}
                    >
                      <PlusIcon className="h-3 w-3" />
                    </Button>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-neon-green">
                      R$ {(item.product.price * item.quantity).toFixed(2)}
                    </span>
                    <Button
                      size="icon"
                      variant="ghost"
                      className="h-7 w-7 text-destructive hover:text-destructive"
                      onClick={() => onRemove(item.product.id)}
                      data-testid={`button-remove-${item.product.id}`}
                    >
                      <TrashIcon className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>

          <div className="border-t border-border p-4">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Total</span>
              <span
                className="text-2xl font-bold text-neon-green"
                data-testid="text-cart-total"
              >
                R$ {total.toFixed(2)}
              </span>
            </div>
            <Button
              className="w-full gap-2 bg-gradient-to-r from-neon-purple to-neon-blue text-white hover:opacity-90"
              size="lg"
              onClick={onCheckout}
              data-testid="button-checkout"
            >
              <ReceiptIcon className="h-5 w-5" />
              Finalizar Compra
            </Button>
          </div>
        </>
      )}
    </Card>
  );
}
