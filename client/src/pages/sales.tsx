import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { TrendingUp, DollarSign, ShoppingCart, Package } from "lucide-react";
import { useSales } from "@/hooks/use-sales";
import { format, startOfDay, startOfWeek, startOfMonth, isWithinInterval, subDays } from "date-fns";
import { ptBR } from "date-fns/locale";

type TimeFilter = "today" | "week" | "month" | "all";

interface ParsedSaleItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
}

const CHART_COLORS = ["#9b59ff", "#00d4ff", "#b794f6", "#60a5fa", "#a78bfa"];

export default function Sales() {
  const { sales, loading } = useSales();
  const [timeFilter, setTimeFilter] = useState<TimeFilter>("week");

  const filteredSales = useMemo(() => {
    if (!sales.length) return [];

    const now = new Date();
    let startDate: Date;

    switch (timeFilter) {
      case "today":
        startDate = startOfDay(now);
        break;
      case "week":
        startDate = startOfWeek(now, { weekStartsOn: 1 });
        break;
      case "month":
        startDate = startOfMonth(now);
        break;
      case "all":
      default:
        return sales;
    }

    return sales.filter((sale: { createdAt: Date | string }) => {
      const saleDate = new Date(sale.createdAt);
      return isWithinInterval(saleDate, { start: startDate, end: now });
    });
  }, [sales, timeFilter]);

  const stats = useMemo(() => {
    const totalRevenue = filteredSales.reduce((sum: number, sale: { total: number }) => sum + sale.total, 0);
    const totalSales = filteredSales.length;
    
    let totalItems = 0;
    const productSales: Record<string, { name: string; quantity: number; revenue: number }> = {};
    
    filteredSales.forEach((sale: { items: string }) => {
      try {
        const items: ParsedSaleItem[] = JSON.parse(sale.items);
        items.forEach((item) => {
          totalItems += item.quantity;
          if (!productSales[item.name]) {
            productSales[item.name] = { name: item.name, quantity: 0, revenue: 0 };
          }
          productSales[item.name].quantity += item.quantity;
          productSales[item.name].revenue += item.price * item.quantity;
        });
      } catch {
        // Invalid JSON
      }
    });

    const topProducts = Object.values(productSales)
      .sort((a, b) => b.revenue - a.revenue)
      .slice(0, 5);

    const avgTicket = totalSales > 0 ? totalRevenue / totalSales : 0;

    return { totalRevenue, totalSales, totalItems, topProducts, avgTicket };
  }, [filteredSales]);

  const dailyData = useMemo(() => {
    const days = timeFilter === "today" ? 1 : timeFilter === "week" ? 7 : 30;
    const data: { date: string; revenue: number; sales: number }[] = [];

    for (let i = days - 1; i >= 0; i--) {
      const date = subDays(new Date(), i);
      const dayStart = startOfDay(date);
      const dayEnd = new Date(dayStart);
      dayEnd.setDate(dayEnd.getDate() + 1);

      const daySales = sales.filter((sale: { createdAt: Date | string }) => {
        const saleDate = new Date(sale.createdAt);
        return isWithinInterval(saleDate, { start: dayStart, end: dayEnd });
      });

      data.push({
        date: format(date, days <= 7 ? "EEE" : "dd/MM", { locale: ptBR }),
        revenue: daySales.reduce((sum: number, s: { total: number }) => sum + s.total, 0),
        sales: daySales.length,
      });
    }

    return data;
  }, [sales, timeFilter]);

  const formatCurrency = (value: number) =>
    new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value);

  if (loading) {
    return (
      <div className="flex h-full flex-col gap-4 overflow-y-auto p-4 lg:p-6">
        <Skeleton className="h-10 w-48" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-28" />
          ))}
        </div>
        <Skeleton className="h-80" />
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col gap-4 overflow-y-auto p-4 lg:p-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-xl font-bold" data-testid="text-sales-title">
          Histórico de Vendas
        </h2>
        <Select value={timeFilter} onValueChange={(v) => setTimeFilter(v as TimeFilter)}>
          <SelectTrigger className="w-40" data-testid="select-time-filter">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="today">Hoje</SelectItem>
            <SelectItem value="week">Esta Semana</SelectItem>
            <SelectItem value="month">Este Mês</SelectItem>
            <SelectItem value="all">Todo Período</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Receita Total
            </CardTitle>
            <DollarSign className="h-4 w-4 text-neon-green" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-neon-green" data-testid="text-total-revenue">
              {formatCurrency(stats.totalRevenue)}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Vendas
            </CardTitle>
            <ShoppingCart className="h-4 w-4 text-neon-purple" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="text-total-sales">
              {stats.totalSales}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Itens Vendidos
            </CardTitle>
            <Package className="h-4 w-4 text-neon-blue" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="text-total-items">
              {stats.totalItems}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Ticket Médio
            </CardTitle>
            <TrendingUp className="h-4 w-4 text-neon-purple" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="text-avg-ticket">
              {formatCurrency(stats.avgTicket)}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">Receita por Dia</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={dailyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis
                    dataKey="date"
                    tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
                    axisLine={{ stroke: "hsl(var(--border))" }}
                  />
                  <YAxis
                    tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
                    axisLine={{ stroke: "hsl(var(--border))" }}
                    tickFormatter={(v) => `R$${v}`}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                    labelStyle={{ color: "hsl(var(--foreground))" }}
                    formatter={(value: number) => [formatCurrency(value), "Receita"]}
                  />
                  <Bar dataKey="revenue" fill="#9b59ff" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Produtos Mais Vendidos</CardTitle>
          </CardHeader>
          <CardContent>
            {stats.topProducts.length === 0 ? (
              <p className="py-8 text-center text-sm text-muted-foreground">
                Nenhuma venda registrada
              </p>
            ) : (
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={stats.topProducts}
                      dataKey="revenue"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      innerRadius={40}
                      outerRadius={80}
                      paddingAngle={2}
                    >
                      {stats.topProducts.map((_, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={CHART_COLORS[index % CHART_COLORS.length]}
                        />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "8px",
                      }}
                      formatter={(value: number) => formatCurrency(value)}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Vendas Recentes</CardTitle>
        </CardHeader>
        <CardContent>
          {filteredSales.length === 0 ? (
            <p className="py-8 text-center text-sm text-muted-foreground">
              Nenhuma venda no período selecionado
            </p>
          ) : (
            <div className="space-y-3">
              {filteredSales.slice(0, 10).map((sale: { id: string; createdAt: Date | string; items: string; total: number }) => {
                let items: ParsedSaleItem[] = [];
                try {
                  items = JSON.parse(sale.items);
                } catch {
                  items = [];
                }

                return (
                  <div
                    key={sale.id}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border p-3"
                    data-testid={`sale-item-${sale.id}`}
                  >
                    <div className="flex flex-col gap-1">
                      <span className="text-sm font-medium">
                        {format(new Date(sale.createdAt), "dd/MM/yyyy HH:mm", { locale: ptBR })}
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {items.slice(0, 3).map((item, idx) => (
                          <Badge key={idx} variant="secondary" className="text-xs">
                            {item.quantity}x {item.name}
                          </Badge>
                        ))}
                        {items.length > 3 && (
                          <Badge variant="outline" className="text-xs">
                            +{items.length - 3} mais
                          </Badge>
                        )}
                      </div>
                    </div>
                    <span className="text-lg font-bold text-neon-green">
                      {formatCurrency(sale.total)}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
