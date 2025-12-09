import { useState, useMemo, useCallback } from "react";
import { ProductCard } from "@/components/product-card";
import { CartSidebar } from "@/components/cart-sidebar";
import { MobileCart } from "@/components/mobile-cart";
import { SearchBar } from "@/components/search-bar";
import { ReceiptModal } from "@/components/receipt-modal";
import { CartToast } from "@/components/cart-toast";
import { Skeleton } from "@/components/ui/skeleton";
import { useProducts } from "@/hooks/use-products";
import { useCart } from "@/hooks/use-cart";
import { addSale, updateStock } from "@/lib/db";
import { useToast } from "@/hooks/use-toast";
import type { CartItem, Sale, Product } from "@shared/schema";

interface CompletedSale {
  items: CartItem[];
  total: number;
  sale: Sale;
}

export default function POS() {
  const { products, loading, reload: reloadProducts } = useProducts();
  const {
    items,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    total,
    itemCount,
  } = useCart();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [showReceipt, setShowReceipt] = useState(false);
  const [completedSale, setCompletedSale] = useState<CompletedSale | null>(null);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [addedProduct, setAddedProduct] = useState<Product | null>(null);
  const { toast } = useToast();

  const handleAddToCart = useCallback((product: Product) => {
    addToCart(product);
    setAddedProduct(product);
  }, [addToCart]);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(search.toLowerCase());
      const matchesCategory = category === "" || product.category === category;
      return matchesSearch && matchesCategory;
    });
  }, [products, search, category]);

  const handleCheckout = async () => {
    if (items.length === 0) {
      toast({
        title: "Carrinho vazio",
        description: "Adicione produtos antes de finalizar a compra.",
        variant: "destructive",
      });
      return;
    }

    if (isCheckingOut) return;
    
    setIsCheckingOut(true);

    try {
      const capturedItems = [...items];
      const capturedTotal = total;
      
      const sale = await addSale(capturedItems, capturedTotal);
      
      setCompletedSale({ items: capturedItems, total: capturedTotal, sale });
      setShowReceipt(true);
    } catch (error) {
      console.error("Checkout error:", error);
      toast({
        title: "Erro ao finalizar",
        description: "Não foi possível salvar a venda. Tente novamente.",
        variant: "destructive",
      });
    } finally {
      setIsCheckingOut(false);
    }
  };

  const handleConfirmSale = async () => {
    if (!completedSale) return;
    
    try {
      for (const item of completedSale.items) {
        await updateStock(item.product.id, item.quantity);
      }
      await reloadProducts();
    } catch (error) {
      console.error("Error updating stock:", error);
    }
    
    setShowReceipt(false);
    clearCart();
    setCompletedSale(null);
    
    toast({
      title: "Venda concluída!",
      description: "A venda foi registrada com sucesso.",
    });
  };

  return (
    <div className="flex h-full flex-col lg:flex-row">
      <div className="flex flex-1 flex-col overflow-hidden p-4 lg:p-6">
        <SearchBar
          search={search}
          onSearchChange={setSearch}
          category={category}
          onCategoryChange={setCategory}
        />

        <div className="mt-4 flex-1 overflow-y-auto">
          {loading ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <Skeleton key={i} className="h-28 rounded-lg" />
              ))}
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-2 text-center">
              <p className="text-lg font-medium text-muted-foreground">
                Nenhum produto encontrado
              </p>
              <p className="text-sm text-muted-foreground/70">
                Tente buscar por outro termo ou categoria
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 pb-20 sm:grid-cols-2 lg:pb-4 xl:grid-cols-3">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAdd={handleAddToCart}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="hidden w-80 shrink-0 lg:block xl:w-96">
        <CartSidebar
          items={items}
          total={total}
          onUpdateQuantity={updateQuantity}
          onRemove={removeFromCart}
          onCheckout={handleCheckout}
        />
      </div>

      <MobileCart
        items={items}
        total={total}
        itemCount={itemCount}
        onUpdateQuantity={updateQuantity}
        onRemove={removeFromCart}
        onCheckout={handleCheckout}
      />

      {completedSale && (
        <ReceiptModal
          open={showReceipt}
          onOpenChange={() => {}}
          items={completedSale.items}
          total={completedSale.total}
          onConfirm={handleConfirmSale}
        />
      )}

      <CartToast product={addedProduct} onClose={() => setAddedProduct(null)} />
    </div>
  );
}
