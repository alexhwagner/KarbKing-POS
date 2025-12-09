import { useState, useMemo } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { ProductForm } from "@/components/product-form";
import { SearchIcon, PlusIcon, EditIcon, TrashIcon } from "@/components/icons";
import { AlertTriangle, Layers } from "lucide-react";
import { CategoryManager } from "@/components/category-manager";
import { useProducts } from "@/hooks/use-products";
import { useCategories } from "@/hooks/use-categories";
import { useToast } from "@/hooks/use-toast";
import type { Product } from "@shared/schema";

function getCategoryColor(categories: Array<{id: string; name: string; color: string}>, categoryName: string): string {
  const category = categories.find((c) => c.name === categoryName);
  return category?.color || "#6b7280";
}

export default function Products() {
  const { products, loading, createProduct, editProduct, removeProduct } =
    useProducts();
  const { categories } = useCategories();
  const { toast } = useToast();
  const [search, setSearch] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | undefined>();
  const [deleteProduct, setDeleteProduct] = useState<Product | null>(null);
  const [categoryManagerOpen, setCategoryManagerOpen] = useState(false);

  const filteredProducts = useMemo(() => {
    return products.filter((product) =>
      product.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [products, search]);

  const lowStockProducts = useMemo(() => {
    return products.filter((p) => (p.stock ?? 0) <= (p.lowStockThreshold ?? 5));
  }, [products]);

  const handleCreate = async (data: Omit<Product, "id">) => {
    try {
      await createProduct(data);
      toast({
        title: "Produto criado",
        description: `${data.name} foi adicionado com sucesso.`,
      });
    } catch (error) {
      toast({
        title: "Erro",
        description: "Não foi possível criar o produto.",
        variant: "destructive",
      });
    }
  };

  const handleEdit = async (data: Omit<Product, "id">) => {
    if (!editingProduct) return;
    try {
      await editProduct({ ...editingProduct, ...data });
      setEditingProduct(undefined);
      toast({
        title: "Produto atualizado",
        description: `${data.name} foi atualizado com sucesso.`,
      });
    } catch (error) {
      toast({
        title: "Erro",
        description: "Não foi possível atualizar o produto.",
        variant: "destructive",
      });
    }
  };

  const handleDelete = async () => {
    if (!deleteProduct) return;
    try {
      await removeProduct(deleteProduct.id);
      setDeleteProduct(null);
      toast({
        title: "Produto removido",
        description: `${deleteProduct.name} foi removido com sucesso.`,
      });
    } catch (error) {
      toast({
        title: "Erro",
        description: "Não foi possível remover o produto.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="flex h-full flex-col p-4 lg:p-6">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 sm:max-w-md">
          <SearchIcon className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Buscar produtos..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10 focus:border-neon-purple focus:ring-neon-purple/20"
            data-testid="input-search-products"
          />
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            className="gap-2"
            onClick={() => setCategoryManagerOpen(true)}
            data-testid="button-manage-categories"
          >
            <Layers className="h-4 w-4" />
            <span className="hidden sm:inline">Categorias</span>
          </Button>
          <Button
            className="gap-2 bg-neon-purple hover:bg-neon-purple/90"
            onClick={() => setFormOpen(true)}
            data-testid="button-add-product"
          >
            <PlusIcon className="h-4 w-4" />
            Adicionar Produto
          </Button>
        </div>
      </div>

      {lowStockProducts.length > 0 && !loading && (
        <Card className="mb-4 border-amber-500/30 bg-amber-500/10 p-4" data-testid="alert-low-stock">
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
            <div className="min-w-0 flex-1">
              <h3 className="font-semibold text-amber-400">Alerta de Estoque Baixo</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {lowStockProducts.length} produto{lowStockProducts.length > 1 ? "s" : ""} com estoque baixo ou zerado:
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {lowStockProducts.slice(0, 6).map((p) => (
                  <Badge
                    key={p.id}
                    variant="outline"
                    className={`text-xs ${(p.stock ?? 0) === 0 ? "border-destructive/30 bg-destructive/20 text-destructive" : "border-amber-500/30 bg-amber-500/20 text-amber-400"}`}
                  >
                    {p.name} ({p.stock ?? 0})
                  </Badge>
                ))}
                {lowStockProducts.length > 6 && (
                  <Badge variant="outline" className="text-xs">
                    +{lowStockProducts.length - 6} mais
                  </Badge>
                )}
              </div>
            </div>
          </div>
        </Card>
      )}

      <div className="flex-1 overflow-y-auto">
        {loading ? (
          <div className="space-y-3">
            {Array.from({ length: 5 }).map((_, i) => (
              <Skeleton key={i} className="h-20 rounded-lg" />
            ))}
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center gap-2 text-center">
            <p className="text-lg font-medium text-muted-foreground">
              {search
                ? "Nenhum produto encontrado"
                : "Nenhum produto cadastrado"}
            </p>
            <p className="text-sm text-muted-foreground/70">
              {search
                ? "Tente buscar por outro termo"
                : 'Clique em "Adicionar Produto" para começar'}
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredProducts.map((product) => (
              <Card
                key={product.id}
                className="flex items-center gap-4 p-4"
                data-testid={`card-manage-product-${product.id}`}
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3
                      className="truncate text-base font-semibold"
                      data-testid={`text-manage-name-${product.id}`}
                    >
                      {product.name}
                    </h3>
                    <Badge
                      variant="outline"
                      className="text-xs"
                      style={{
                        backgroundColor: `${getCategoryColor(categories, product.category)}20`,
                        color: getCategoryColor(categories, product.category),
                        borderColor: `${getCategoryColor(categories, product.category)}50`,
                      }}
                    >
                      {product.category}
                    </Badge>
                    {(product.stock ?? 0) === 0 && (
                      <Badge variant="outline" className="border-destructive/30 bg-destructive/20 text-xs text-destructive">
                        Sem estoque
                      </Badge>
                    )}
                    {(product.stock ?? 0) > 0 && (product.stock ?? 0) <= (product.lowStockThreshold ?? 5) && (
                      <Badge variant="outline" className="border-amber-500/30 bg-amber-500/20 text-xs text-amber-400">
                        Baixo
                      </Badge>
                    )}
                  </div>
                  <div className="mt-1 flex items-center gap-3">
                    <p
                      className="text-lg font-bold text-neon-green"
                      data-testid={`text-manage-price-${product.id}`}
                    >
                      R$ {product.price.toFixed(2)}
                    </p>
                    <span className="text-sm text-muted-foreground" data-testid={`text-manage-stock-${product.id}`}>
                      Estoque: {product.stock ?? 0}
                    </span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button
                    size="icon"
                    variant="outline"
                    onClick={() => {
                      setEditingProduct(product);
                      setFormOpen(true);
                    }}
                    data-testid={`button-edit-${product.id}`}
                  >
                    <EditIcon className="h-4 w-4" />
                  </Button>
                  <Button
                    size="icon"
                    variant="outline"
                    className="text-destructive hover:text-destructive"
                    onClick={() => setDeleteProduct(product)}
                    data-testid={`button-delete-${product.id}`}
                  >
                    <TrashIcon className="h-4 w-4" />
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>

      <ProductForm
        product={editingProduct}
        open={formOpen}
        onOpenChange={(open) => {
          setFormOpen(open);
          if (!open) setEditingProduct(undefined);
        }}
        onSubmit={editingProduct ? handleEdit : handleCreate}
      />

      <AlertDialog
        open={!!deleteProduct}
        onOpenChange={(open) => !open && setDeleteProduct(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirmar exclusão</AlertDialogTitle>
            <AlertDialogDescription>
              Tem certeza que deseja excluir o produto "{deleteProduct?.name}"?
              Esta ação não pode ser desfeita.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel data-testid="button-cancel-delete">
              Cancelar
            </AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              onClick={handleDelete}
              data-testid="button-confirm-delete"
            >
              Excluir
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <CategoryManager
        open={categoryManagerOpen}
        onOpenChange={setCategoryManagerOpen}
      />
    </div>
  );
}
