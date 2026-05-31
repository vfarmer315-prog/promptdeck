import { Search, Star, X } from "lucide-react";
import { CATEGORIES, type CategoryId } from "../types";
import type { SortKey } from "../hooks/usePrompts";

interface ToolbarProps {
  search: string;
  sort: SortKey;
  category: CategoryId | "all";
  favoritesOnly: boolean;
  resultCount: number;
  onSearch: (value: string) => void;
  onSort: (value: SortKey) => void;
  onCategory: (value: CategoryId | "all") => void;
  onToggleFavorites: () => void;
}

export function Toolbar({
  search,
  sort,
  category,
  favoritesOnly,
  resultCount,
  onSearch,
  onSort,
  onCategory,
  onToggleFavorites,
}: ToolbarProps) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <div className="relative min-w-[200px] flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            className="input pl-9 pr-9"
            placeholder="Search prompts, tags, content…"
            value={search}
            onChange={(e) => onSearch(e.target.value)}
            type="search"
            aria-label="Search prompts"
          />
          {search && (
            <button
              onClick={() => onSearch("")}
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              aria-label="Clear search"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Category picker — only on small screens (sidebar covers desktop). */}
        <select
          className="input w-auto lg:hidden"
          value={favoritesOnly ? "all" : category}
          onChange={(e) => onCategory(e.target.value as CategoryId | "all")}
          aria-label="Filter by category"
        >
          <option value="all">All categories</option>
          {CATEGORIES.map((c) => (
            <option key={c.id} value={c.id}>
              {c.emoji} {c.label}
            </option>
          ))}
        </select>

        <button
          onClick={onToggleFavorites}
          className={favoritesOnly ? "btn-primary lg:hidden" : "btn-outline lg:hidden"}
          aria-pressed={favoritesOnly}
          title="Show favorites only"
        >
          <Star className={`h-4 w-4 ${favoritesOnly ? "fill-white" : ""}`} />
        </button>

        <select
          className="input w-auto"
          value={sort}
          onChange={(e) => onSort(e.target.value as SortKey)}
          aria-label="Sort prompts"
        >
          <option value="recent">Recently updated</option>
          <option value="title">Title A–Z</option>
          <option value="favorite">Favorites first</option>
        </select>
      </div>

      <p className="text-sm text-slate-500 dark:text-slate-400">
        {resultCount} {resultCount === 1 ? "prompt" : "prompts"}
      </p>
    </div>
  );
}
