import { Copy, Pencil, Play, Star, Trash2, Variable } from "lucide-react";
import type { Prompt } from "../types";
import { CATEGORIES } from "../types";
import { extractVariables } from "../lib/template";

interface PromptCardProps {
  prompt: Prompt;
  onRun: (prompt: Prompt) => void;
  onCopy: (prompt: Prompt) => void;
  onEdit: (prompt: Prompt) => void;
  onDelete: (prompt: Prompt) => void;
  onToggleFavorite: (id: string) => void;
}

const CATEGORY_META = Object.fromEntries(
  CATEGORIES.map((c) => [c.id, c]),
) as Record<string, (typeof CATEGORIES)[number]>;

export function PromptCard({
  prompt,
  onRun,
  onCopy,
  onEdit,
  onDelete,
  onToggleFavorite,
}: PromptCardProps) {
  const category = CATEGORY_META[prompt.category];
  const variables = extractVariables(prompt.body);

  return (
    <article className="card group flex flex-col gap-3 p-4 hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-start gap-2">
        <span className="chip bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
          {category?.emoji} {category?.label}
        </span>
        {variables.length > 0 && (
          <span
            className="chip bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-300"
            title={`${variables.length} variable(s): ${variables.join(", ")}`}
          >
            <Variable className="h-3 w-3" />
            {variables.length}
          </span>
        )}
        <button
          onClick={() => onToggleFavorite(prompt.id)}
          className="ml-auto rounded-lg p-1 text-slate-300 transition hover:text-amber-500 dark:text-slate-600"
          aria-label={prompt.favorite ? "Remove from favorites" : "Add to favorites"}
          aria-pressed={prompt.favorite}
        >
          <Star
            className={`h-4 w-4 ${prompt.favorite ? "fill-amber-400 text-amber-400" : ""}`}
          />
        </button>
      </div>

      <button onClick={() => onRun(prompt)} className="text-left">
        <h3 className="line-clamp-1 font-bold text-slate-900 group-hover:text-brand-600 dark:text-slate-50 dark:group-hover:text-brand-300">
          {prompt.title}
        </h3>
      </button>

      <p className="line-clamp-3 whitespace-pre-wrap font-mono text-xs leading-relaxed text-slate-500 dark:text-slate-400">
        {prompt.body}
      </p>

      {prompt.tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {prompt.tags.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className="chip bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400"
            >
              #{tag}
            </span>
          ))}
        </div>
      )}

      <div className="mt-auto flex items-center gap-1 border-t border-slate-100 pt-3 dark:border-slate-800">
        <button onClick={() => onRun(prompt)} className="btn-primary flex-1 py-1.5">
          <Play className="h-3.5 w-3.5" />
          {variables.length > 0 ? "Fill & copy" : "Use"}
        </button>
        <button
          onClick={() => onCopy(prompt)}
          className="btn-ghost px-2 py-1.5"
          title="Copy raw prompt"
          aria-label="Copy raw prompt"
        >
          <Copy className="h-4 w-4" />
        </button>
        <button
          onClick={() => onEdit(prompt)}
          className="btn-ghost px-2 py-1.5"
          title="Edit"
          aria-label="Edit prompt"
        >
          <Pencil className="h-4 w-4" />
        </button>
        <button
          onClick={() => onDelete(prompt)}
          className="btn-ghost px-2 py-1.5 hover:text-red-500"
          title="Delete"
          aria-label="Delete prompt"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
    </article>
  );
}
