import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { SearchIcon, XIcon } from "@/components/icons";
import { useCategories } from "@/hooks/use-categories";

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
  const { categories } = useCategories();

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
        {categories.map((cat) => (
          <Button
            key={cat.id}
            variant={category === cat.name ? "default" : "outline"}
            size="sm"
            onClick={() => onCategoryChange(cat.name)}
            className={
              category === cat.name
                ? "bg-neon-purple hover:bg-neon-purple/90"
                : ""
            }
            data-testid={`button-category-${cat.name.toLowerCase()}`}
          >
            <div
              className="mr-1.5 h-2 w-2 rounded-full"
              style={{ backgroundColor: cat.color }}
            />
            {cat.name}
          </Button>
        ))}
      </div>
    </div>
  );
}
