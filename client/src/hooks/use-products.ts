import { useState, useEffect, useCallback } from "react";
import type { Product } from "@shared/schema";
import { 
  getAllProducts, 
  addProduct as dbAddProduct, 
  updateProduct as dbUpdateProduct, 
  deleteProduct as dbDeleteProduct,
  initializeWithDemoData 
} from "@/lib/db";

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadProducts = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await initializeWithDemoData();
      setProducts(data);
    } catch (e) {
      console.error("Error loading products:", e);
      setError("Erro ao carregar produtos");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  const createProduct = useCallback(async (product: Omit<Product, "id">) => {
    try {
      await dbAddProduct(product);
      const freshData = await getAllProducts();
      setProducts(freshData);
    } catch (e) {
      console.error("Error creating product:", e);
      throw new Error("Erro ao criar produto");
    }
  }, []);

  const editProduct = useCallback(async (product: Product) => {
    try {
      await dbUpdateProduct(product);
      const freshData = await getAllProducts();
      setProducts(freshData);
    } catch (e) {
      console.error("Error updating product:", e);
      throw new Error("Erro ao atualizar produto");
    }
  }, []);

  const removeProduct = useCallback(async (id: string) => {
    try {
      await dbDeleteProduct(id);
      const freshData = await getAllProducts();
      setProducts(freshData);
    } catch (e) {
      console.error("Error deleting product:", e);
      throw new Error("Erro ao remover produto");
    }
  }, []);

  return {
    products,
    loading,
    error,
    createProduct,
    editProduct,
    removeProduct,
    reload: loadProducts,
  };
}
