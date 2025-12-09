import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { SearchIcon, XIcon } from "@/components/icons";
import { PRODUCT_CATEGORIES } from "@shared/schema";

interface SearchBarProps {
  search: string;
  onSearchChange: (value: string) => void;
  category: string;
  onCategoryChange: (category: string) => void;
}

export function SearchBar({
  search,
  onSearchChange,
  category,
  onCategoryChange,
}: SearchBarProps) {
  return (
    <div className="space-y-3">
      <div className="relative">
        <SearchIcon className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Buscar produtos..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-10 pr-10 focus:border-neon-purple focus:ring-neon-purple/20"
          data-testid="input-search"
        />
        {search && (
          <button
            onClick={() => onSearchChange("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            data-testid="button-clear-search"
          >
            <XIcon className="h-4 w-4" />
          </button>
        )}
      </div>

      <div className="flex flex-wrap gap-2">
        <Button
          variant={category === "" ? "default" : "outline"}
          size="sm"
          onClick={() => onCategoryChange("")}
          className={
            category === ""
              ? "bg-neon-purple hover:bg-neon-purple/90"
              : ""
          }
          data-testid="button-category-all"
        >
          Todos
        </Button>
        {PRODUCT_CATEGORIES.map((cat) => (
          <Button
            key={cat}
            variant={category === cat ? "default" : "outline"}
            size="sm"
            onClick={() => onCategoryChange(cat)}
            className={
              category === cat
                ? "bg-neon-purple hover:bg-neon-purple/90"
                : ""
            }
            data-testid={`button-category-${cat.toLowerCase()}`}
          >
            {cat}
          </Button>
        ))}
      </div>
    </div>
  );
}
