import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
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
import { PlusIcon, EditIcon, TrashIcon } from "@/components/icons";
import { Layers } from "lucide-react";
import { useCategories } from "@/hooks/use-categories";
import type { Category } from "@shared/schema";

const PRESET_COLORS = [
  "#a855f7", // Purple
  "#06b6d4", // Cyan
  "#22c55e", // Green
  "#f59e0b", // Amber
  "#ef4444", // Red
  "#3b82f6", // Blue
  "#ec4899", // Pink
  "#6b7280", // Gray
];

interface CategoryFormProps {
  category?: Category;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (data: Omit<Category, "id">) => void;
}

function CategoryForm({ category, open, onOpenChange, onSubmit }: CategoryFormProps) {
  const [name, setName] = useState(category?.name || "");
  const [color, setColor] = useState(category?.color || PRESET_COLORS[0]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      onSubmit({ name: name.trim(), color });
      setName("");
      setColor(PRESET_COLORS[0]);
      onOpenChange(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>
            {category ? "Editar Categoria" : "Nova Categoria"}
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="cat-name">Nome</Label>
            <Input
              id="cat-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ex: Eletrônicos"
              data-testid="input-category-name"
            />
          </div>
          <div className="space-y-2">
            <Label>Cor</Label>
            <div className="flex flex-wrap gap-2">
              {PRESET_COLORS.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setColor(c)}
                  className={`h-8 w-8 rounded-md border-2 transition-all ${
                    color === c ? "border-white scale-110" : "border-transparent"
                  }`}
                  style={{ backgroundColor: c }}
                  data-testid={`color-${c}`}
                />
              ))}
            </div>
          </div>
          <div className="flex gap-3 pt-2">
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={() => onOpenChange(false)}
            >
              Cancelar
            </Button>
            <Button
              type="submit"
              className="flex-1 bg-neon-purple hover:bg-neon-purple/90"
              data-testid="button-save-category"
            >
              Salvar
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

interface CategoryManagerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CategoryManager({ open, onOpenChange }: CategoryManagerProps) {
  const { categories, createCategory, editCategory, removeCategory } = useCategories();
  const [formOpen, setFormOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | undefined>();
  const [deleteCategory, setDeleteCategory] = useState<Category | null>(null);

  const handleCreate = (data: Omit<Category, "id">) => {
    createCategory(data);
  };

  const handleEdit = (data: Omit<Category, "id">) => {
    if (editingCategory) {
      editCategory({ ...editingCategory, ...data });
      setEditingCategory(undefined);
    }
  };

  const handleDelete = () => {
    if (deleteCategory) {
      removeCategory(deleteCategory.id);
      setDeleteCategory(null);
    }
  };

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Layers className="h-5 w-5" />
              Gerenciar Categorias
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-3 max-h-80 overflow-y-auto py-2">
            {categories.map((cat) => (
              <Card
                key={cat.id}
                className="flex items-center gap-3 p-3"
                data-testid={`card-category-${cat.id}`}
              >
                <div
                  className="h-4 w-4 shrink-0 rounded-full"
                  style={{ backgroundColor: cat.color }}
                />
                <span className="flex-1 font-medium truncate">{cat.name}</span>
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={() => {
                    setEditingCategory(cat);
                    setFormOpen(true);
                  }}
                  data-testid={`button-edit-category-${cat.id}`}
                >
                  <EditIcon className="h-4 w-4" />
                </Button>
                <Button
                  size="icon"
                  variant="ghost"
                  className="text-destructive hover:text-destructive"
                  onClick={() => setDeleteCategory(cat)}
                  data-testid={`button-delete-category-${cat.id}`}
                >
                  <TrashIcon className="h-4 w-4" />
                </Button>
              </Card>
            ))}
          </div>

          <Button
            className="w-full gap-2 bg-neon-purple hover:bg-neon-purple/90"
            onClick={() => {
              setEditingCategory(undefined);
              setFormOpen(true);
            }}
            data-testid="button-add-category"
          >
            <PlusIcon className="h-4 w-4" />
            Nova Categoria
          </Button>
        </DialogContent>
      </Dialog>

      <CategoryForm
        category={editingCategory}
        open={formOpen}
        onOpenChange={(open) => {
          setFormOpen(open);
          if (!open) setEditingCategory(undefined);
        }}
        onSubmit={editingCategory ? handleEdit : handleCreate}
      />

      <AlertDialog
        open={!!deleteCategory}
        onOpenChange={(open) => !open && setDeleteCategory(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Excluir categoria</AlertDialogTitle>
            <AlertDialogDescription>
              Tem certeza que deseja excluir "{deleteCategory?.name}"?
              Produtos nesta categoria não serão removidos.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              onClick={handleDelete}
            >
              Excluir
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
