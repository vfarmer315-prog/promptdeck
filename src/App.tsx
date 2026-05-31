import { useRef, useState } from "react";
import { Header } from "./components/Header";
import { Sidebar } from "./components/Sidebar";
import { Toolbar } from "./components/Toolbar";
import { PromptCard } from "./components/PromptCard";
import { EmptyState } from "./components/EmptyState";
import { PromptForm } from "./components/PromptForm";
import { RunModal } from "./components/RunModal";
import { ConfirmDialog } from "./components/ConfirmDialog";
import { useToast } from "./components/Toast";
import { useTheme } from "./hooks/useTheme";
import { useClipboard } from "./hooks/useClipboard";
import {
  usePrompts,
  type PromptDraft,
  type PromptFilters,
  type SortKey,
} from "./hooks/usePrompts";
import type { CategoryId, Prompt } from "./types";
import { buildExportBundle, parseImport } from "./lib/storage";

export default function App() {
  const [theme, toggleTheme] = useTheme();
  const toast = useToast();
  const copy = useClipboard();
  const {
    counts,
    add,
    update,
    remove,
    toggleFavorite,
    merge,
    resetToSeed,
    select,
  } = usePrompts();

  const [filters, setFilters] = useState<PromptFilters>({
    search: "",
    category: "all",
    favoritesOnly: false,
    sort: "recent",
  });

  // Dialog state
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Prompt | null>(null);
  const [running, setRunning] = useState<Prompt | null>(null);
  const [pendingDelete, setPendingDelete] = useState<Prompt | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const visible = select(filters);
  const isFiltered =
    filters.search !== "" ||
    filters.category !== "all" ||
    filters.favoritesOnly;

  function patch(part: Partial<PromptFilters>) {
    setFilters((f) => ({ ...f, ...part }));
  }

  function openNew() {
    setEditing(null);
    setFormOpen(true);
  }

  function openEdit(prompt: Prompt) {
    setEditing(prompt);
    setFormOpen(true);
  }

  function handleSubmit(draft: PromptDraft) {
    if (editing) {
      update(editing.id, draft);
      toast.success("Prompt updated.");
    } else {
      add(draft);
      toast.success("Prompt created.");
    }
    setFormOpen(false);
    setEditing(null);
  }

  async function quickCopy(prompt: Prompt) {
    const ok = await copy(prompt.body);
    ok ? toast.success("Prompt copied to clipboard.") : toast.error("Copy failed.");
  }

  function confirmDelete() {
    if (!pendingDelete) return;
    remove(pendingDelete.id);
    toast.success("Prompt deleted.");
    setPendingDelete(null);
  }

  function handleExport() {
    try {
      const bundle = buildExportBundle(select({ ...filters, search: "", category: "all", favoritesOnly: false }));
      const blob = new Blob([JSON.stringify(bundle, null, 2)], {
        type: "application/json",
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `promptdeck-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      toast.success(`Exported ${bundle.prompts.length} prompts.`);
    } catch {
      toast.error("Export failed.");
    }
  }

  function handleImportClick() {
    fileInputRef.current?.click();
  }

  async function handleImportFile(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = ""; // allow re-importing the same file
    if (!file) return;
    try {
      const text = await file.text();
      const incoming = parseImport(text);
      merge(incoming);
      toast.success(`Imported ${incoming.length} prompts.`);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Import failed.");
    }
  }

  return (
    <div className="min-h-screen">
      <Header
        theme={theme}
        onToggleTheme={toggleTheme}
        onNew={openNew}
        onImport={handleImportClick}
        onExport={handleExport}
      />

      <input
        ref={fileInputRef}
        type="file"
        accept="application/json,.json"
        className="hidden"
        onChange={handleImportFile}
      />

      <main className="mx-auto flex max-w-7xl gap-6 px-4 py-6 sm:px-6">
        <aside className="hidden w-60 shrink-0 lg:block">
          <div className="sticky top-20">
            <Sidebar
              active={filters.category}
              favoritesOnly={filters.favoritesOnly}
              counts={counts}
              onSelectCategory={(category) =>
                patch({ category, favoritesOnly: false })
              }
              onToggleFavorites={() =>
                patch({ favoritesOnly: !filters.favoritesOnly })
              }
            />
            <MobileImportExportHint />
          </div>
        </aside>

        <section className="min-w-0 flex-1">
          <Toolbar
            search={filters.search}
            sort={filters.sort}
            category={filters.category}
            favoritesOnly={filters.favoritesOnly}
            resultCount={visible.length}
            onSearch={(search) => patch({ search })}
            onSort={(sort: SortKey) => patch({ sort })}
            onCategory={(category: CategoryId | "all") =>
              patch({ category, favoritesOnly: false })
            }
            onToggleFavorites={() =>
              patch({ favoritesOnly: !filters.favoritesOnly })
            }
          />

          <div className="mt-4">
            {visible.length === 0 ? (
              <EmptyState
                isFiltered={isFiltered}
                onNew={openNew}
                onReset={() => {
                  resetToSeed();
                  toast.success("Starter prompts restored.");
                }}
                onClearFilters={() =>
                  setFilters({
                    search: "",
                    category: "all",
                    favoritesOnly: false,
                    sort: filters.sort,
                  })
                }
              />
            ) : (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {visible.map((prompt) => (
                  <PromptCard
                    key={prompt.id}
                    prompt={prompt}
                    onRun={setRunning}
                    onCopy={quickCopy}
                    onEdit={openEdit}
                    onDelete={setPendingDelete}
                    onToggleFavorite={toggleFavorite}
                  />
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      <footer className="mx-auto max-w-7xl px-4 py-8 text-center text-xs text-slate-400 sm:px-6">
        PromptDeck · 100% local-first · your prompts never leave your browser.
      </footer>

      <PromptForm
        open={formOpen}
        initial={editing}
        onClose={() => {
          setFormOpen(false);
          setEditing(null);
        }}
        onSubmit={handleSubmit}
      />

      <RunModal prompt={running} onClose={() => setRunning(null)} onCopy={copy} />

      <ConfirmDialog
        open={!!pendingDelete}
        title="Delete prompt?"
        message={`"${pendingDelete?.title}" will be permanently removed from this browser.`}
        confirmLabel="Delete"
        destructive
        onConfirm={confirmDelete}
        onCancel={() => setPendingDelete(null)}
      />
    </div>
  );
}

function MobileImportExportHint() {
  return (
    <p className="mt-6 px-3 text-xs leading-relaxed text-slate-400 dark:text-slate-500">
      Tip: use <span className="font-semibold">Import / Export</span> in the
      header to back up your deck or move it between devices.
    </p>
  );
}
