import { useState, useEffect, useCallback } from "react";
import {
  getCategories,
  addCategory as addCategoryDb,
  updateCategory as updateCategoryDb,
  deleteCategory as deleteCategoryDb,
} from "@/lib/db";
import type { Category } from "@shared/schema";

export function useCategories() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  const reload = useCallback(() => {
    const cats = getCategories();
    setCategories(cats);
    setLoading(false);
  }, []);

  useEffect(() => {
    reload();
  }, [reload]);

  const createCategory = useCallback(
    (data: Omit<Category, "id">) => {
      const newCat = addCategoryDb(data);
      reload();
      return newCat;
    },
    [reload]
  );

  const editCategory = useCallback(
    (category: Category) => {
      updateCategoryDb(category);
      reload();
    },
    [reload]
  );

  const removeCategory = useCallback(
    (id: string) => {
      deleteCategoryDb(id);
      reload();
    },
    [reload]
  );

  return {
    categories,
    loading,
    reload,
    createCategory,
    editCategory,
    removeCategory,
  };
}
