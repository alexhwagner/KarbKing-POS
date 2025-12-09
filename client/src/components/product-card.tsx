import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PlusIcon } from "@/components/icons";
import { AlertTriangle } from "lucide-react";
import type { Product } from "@shared/schema";

interface ProductCardProps {
  product: Product;
  onAdd: (product: Product) => void;
}

const categoryColors: Record<string, string> = {
  Tabaco: "bg-amber-500/20 text-amber-400 border-amber-500/30",
  Acessórios: "bg-neon-purple/20 text-neon-purple border-neon-purple/30",
  Bebidas: "bg-neon-blue/20 text-neon-blue border-neon-blue/30",
  Snacks: "bg-neon-green/20 text-neon-green border-neon-green/30",
  Outros: "bg-muted text-muted-foreground border-border",
};

export function ProductCard({ product, onAdd }: ProductCardProps) {
  const categoryColor = categoryColors[product.category] || categoryColors.Outros;
  const isLowStock = (product.stock ?? 0) <= (product.lowStockThreshold ?? 5);
  const isOutOfStock = (product.stock ?? 0) === 0;

  return (
    <Card
      className={`group relative overflow-visible p-4 transition-all duration-200 hover:border-neon-purple/50 hover:shadow-[0_0_20px_rgba(155,89,255,0.15)] ${
        isOutOfStock ? "opacity-60" : ""
      }`}
      data-testid={`card-product-${product.id}`}
    >
      <div className="flex flex-col gap-3">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 flex-1">
            <h3
              className="truncate text-base font-semibold text-foreground"
              data-testid={`text-product-name-${product.id}`}
            >
              {product.name}
            </h3>
            <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
              <Badge
                variant="outline"
                className={`text-xs ${categoryColor}`}
                data-testid={`badge-category-${product.id}`}
              >
                {product.category}
              </Badge>
              {isLowStock && !isOutOfStock && (
                <Badge
                  variant="outline"
                  className="gap-1 border-amber-500/30 bg-amber-500/20 text-xs text-amber-400"
                  data-testid={`badge-low-stock-${product.id}`}
                >
                  <AlertTriangle className="h-3 w-3" />
                  Baixo
                </Badge>
              )}
              {isOutOfStock && (
                <Badge
                  variant="outline"
                  className="border-destructive/30 bg-destructive/20 text-xs text-destructive"
                  data-testid={`badge-out-of-stock-${product.id}`}
                >
                  Sem estoque
                </Badge>
              )}
            </div>
          </div>
          <Button
            size="icon"
            variant="default"
            className="shrink-0 bg-neon-purple hover:bg-neon-purple/90"
            onClick={() => onAdd(product)}
            disabled={isOutOfStock}
            data-testid={`button-add-${product.id}`}
          >
            <PlusIcon className="h-4 w-4" />
          </Button>
        </div>
        <div className="flex items-center justify-between gap-2">
          <span
            className="text-xl font-bold text-neon-green"
            data-testid={`text-price-${product.id}`}
          >
            R$ {product.price.toFixed(2)}
          </span>
          <span
            className={`text-sm ${isLowStock ? "text-amber-400" : "text-muted-foreground"}`}
            data-testid={`text-stock-${product.id}`}
          >
            {product.stock ?? 0} un.
          </span>
        </div>
      </div>
    </Card>
  );
}
