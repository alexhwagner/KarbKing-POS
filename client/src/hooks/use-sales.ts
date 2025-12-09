import { useState, useEffect, useCallback } from "react";
import type { Sale } from "@shared/schema";
import { getAllSales } from "@/lib/db";

export function useSales() {
  const [sales, setSales] = useState<Sale[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadSales = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getAllSales();
      // Sort by date descending
      data.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      setSales(data);
    } catch (e) {
      console.error("Error loading sales:", e);
      setError("Erro ao carregar vendas");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadSales();
  }, [loadSales]);

  return {
    sales,
    loading,
    error,
    reload: loadSales,
  };
}
