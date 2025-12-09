import { Switch, Route, Link, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Button } from "@/components/ui/button";
import { StoreIcon, PackageIcon, ChartIcon } from "@/components/icons";
import POS from "@/pages/pos";
import Products from "@/pages/products";
import Sales from "@/pages/sales";

function Navigation() {
  const [location] = useLocation();

  return (
    <header className="flex h-14 shrink-0 items-center justify-between gap-4 border-b border-border bg-card px-4 lg:px-6">
      <div className="flex items-center gap-3">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-neon-purple to-neon-blue">
          <StoreIcon className="h-4 w-4 text-white" />
        </div>
        <h1 className="text-lg font-bold tracking-tight" data-testid="text-app-name">
          <span className="text-neon-purple">Karb</span>
          <span className="text-foreground">King</span>
          <span className="ml-1 text-sm font-normal text-muted-foreground">
            Tabacaria
          </span>
        </h1>
      </div>

      <nav className="flex items-center gap-1">
        <Link href="/">
          <Button
            variant={location === "/" ? "secondary" : "ghost"}
            size="sm"
            className={`gap-2 ${location === "/" ? "bg-neon-purple/20 text-neon-purple" : ""}`}
            data-testid="nav-vender"
          >
            <StoreIcon className="h-4 w-4" />
            <span className="hidden sm:inline">Vender</span>
          </Button>
        </Link>
        <Link href="/produtos">
          <Button
            variant={location === "/produtos" ? "secondary" : "ghost"}
            size="sm"
            className={`gap-2 ${location === "/produtos" ? "bg-neon-purple/20 text-neon-purple" : ""}`}
            data-testid="nav-produtos"
          >
            <PackageIcon className="h-4 w-4" />
            <span className="hidden sm:inline">Produtos</span>
          </Button>
        </Link>
        <Link href="/vendas">
          <Button
            variant={location === "/vendas" ? "secondary" : "ghost"}
            size="sm"
            className={`gap-2 ${location === "/vendas" ? "bg-neon-purple/20 text-neon-purple" : ""}`}
            data-testid="nav-vendas"
          >
            <ChartIcon className="h-4 w-4" />
            <span className="hidden sm:inline">Vendas</span>
          </Button>
        </Link>
      </nav>
    </header>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={POS} />
      <Route path="/produtos" component={Products} />
      <Route path="/vendas" component={Sales} />
      <Route>
        <div className="flex h-full items-center justify-center">
          <p className="text-muted-foreground">Página não encontrada</p>
        </div>
      </Route>
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="flex h-screen flex-col bg-background text-foreground">
          <Navigation />
          <main className="flex-1 overflow-hidden">
            <Router />
          </main>
        </div>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
