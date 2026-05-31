import { FileSearch, Plus, RotateCcw } from "lucide-react";

interface EmptyStateProps {
  /** True when the deck is genuinely empty vs. just filtered to nothing. */
  isFiltered: boolean;
  onNew: () => void;
  onReset: () => void;
  onClearFilters: () => void;
}

export function EmptyState({
  isFiltered,
  onNew,
  onReset,
  onClearFilters,
}: EmptyStateProps) {
  return (
    <div className="card flex flex-col items-center justify-center gap-4 px-6 py-16 text-center">
      <span className="grid h-14 w-14 place-items-center rounded-2xl bg-brand-50 text-brand-500 dark:bg-brand-500/10">
        <FileSearch className="h-7 w-7" />
      </span>

      {isFiltered ? (
        <>
          <div>
            <h3 className="text-lg font-bold">No prompts match your filters</h3>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Try a different search term or clear the filters.
            </p>
          </div>
          <button onClick={onClearFilters} className="btn-outline">
            Clear filters
          </button>
        </>
      ) : (
        <>
          <div>
            <h3 className="text-lg font-bold">Your deck is empty</h3>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Create your first prompt, or restore the starter examples.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <button onClick={onNew} className="btn-primary">
              <Plus className="h-4 w-4" />
              New prompt
            </button>
            <button onClick={onReset} className="btn-outline">
              <RotateCcw className="h-4 w-4" />
              Restore examples
            </button>
          </div>
        </>
      )}
    </div>
  );
}
