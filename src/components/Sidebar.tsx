import { Star, LayoutGrid } from "lucide-react";
import { CATEGORIES, type CategoryId } from "../types";

interface SidebarProps {
  active: CategoryId | "all";
  favoritesOnly: boolean;
  counts: { total: number; favorites: number; byCategory: Map<string, number> };
  onSelectCategory: (category: CategoryId | "all") => void;
  onToggleFavorites: () => void;
}

export function Sidebar({
  active,
  favoritesOnly,
  counts,
  onSelectCategory,
  onToggleFavorites,
}: SidebarProps) {
  return (
    <nav className="flex flex-col gap-1" aria-label="Categories">
      <SidebarItem
        label="All prompts"
        icon={<LayoutGrid className="h-4 w-4" />}
        count={counts.total}
        active={active === "all" && !favoritesOnly}
        onClick={() => onSelectCategory("all")}
      />
      <SidebarItem
        label="Favorites"
        icon={<Star className="h-4 w-4" />}
        count={counts.favorites}
        active={favoritesOnly}
        onClick={onToggleFavorites}
        accent
      />

      <div className="my-2 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
        Categories
      </div>

      {CATEGORIES.map((c) => (
        <SidebarItem
          key={c.id}
          label={`${c.emoji}  ${c.label}`}
          count={counts.byCategory.get(c.id) ?? 0}
          active={active === c.id && !favoritesOnly}
          onClick={() => onSelectCategory(c.id)}
        />
      ))}
    </nav>
  );
}

interface ItemProps {
  label: string;
  count: number;
  active: boolean;
  onClick: () => void;
  icon?: React.ReactNode;
  accent?: boolean;
}

function SidebarItem({ label, count, active, onClick, icon, accent }: ItemProps) {
  return (
    <button
      onClick={onClick}
      aria-current={active ? "true" : undefined}
      className={[
        "group flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium transition",
        active
          ? "bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-300"
          : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/70",
      ].join(" ")}
    >
      {icon && (
        <span className={accent && active ? "text-amber-500" : ""}>{icon}</span>
      )}
      <span className="flex-1 truncate text-left">{label}</span>
      <span
        className={[
          "chip min-w-[1.5rem] justify-center tabular-nums",
          active
            ? "bg-brand-100 text-brand-700 dark:bg-brand-500/20 dark:text-brand-200"
            : "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400",
        ].join(" ")}
      >
        {count}
      </span>
    </button>
  );
}
