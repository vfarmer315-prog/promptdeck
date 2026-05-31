import {
  Download,
  Github,
  Moon,
  Plus,
  Sparkles,
  Sun,
  Upload,
} from "lucide-react";
import type { Theme } from "../hooks/useTheme";

interface HeaderProps {
  theme: Theme;
  onToggleTheme: () => void;
  onNew: () => void;
  onImport: () => void;
  onExport: () => void;
}

const REPO_URL = "https://github.com/vfarmer315-prog/promptdeck";

export function Header({
  theme,
  onToggleTheme,
  onNew,
  onImport,
  onExport,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/80 backdrop-blur dark:border-slate-800/80 dark:bg-slate-950/80">
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 sm:px-6">
        <a
          href="/"
          className="flex items-center gap-2.5"
          aria-label="PromptDeck home"
        >
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-brand-400 to-brand-600 text-white shadow-sm">
            <Sparkles className="h-5 w-5" />
          </span>
          <span className="text-lg font-extrabold tracking-tight">
            Prompt<span className="text-brand-500">Deck</span>
          </span>
        </a>

        <div className="ml-auto flex items-center gap-1.5">
          <button
            onClick={onImport}
            className="btn-ghost hidden px-2.5 sm:inline-flex"
            title="Import prompts from a JSON file"
          >
            <Upload className="h-4 w-4" />
            <span className="hidden md:inline">Import</span>
          </button>
          <button
            onClick={onExport}
            className="btn-ghost hidden px-2.5 sm:inline-flex"
            title="Export your deck as JSON"
          >
            <Download className="h-4 w-4" />
            <span className="hidden md:inline">Export</span>
          </button>

          <a
            href={REPO_URL}
            target="_blank"
            rel="noreferrer noopener"
            className="btn-ghost px-2.5"
            title="View source on GitHub"
            aria-label="View source on GitHub"
          >
            <Github className="h-4 w-4" />
          </a>

          <button
            onClick={onToggleTheme}
            className="btn-ghost px-2.5"
            title="Toggle light / dark theme"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>

          <button onClick={onNew} className="btn-primary px-3">
            <Plus className="h-4 w-4" />
            <span className="hidden sm:inline">New prompt</span>
          </button>
        </div>
      </div>
    </header>
  );
}
