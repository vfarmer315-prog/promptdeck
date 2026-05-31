import { useCallback, useMemo } from "react";
import type { CategoryId, Prompt } from "../types";
import { SEED_PROMPTS } from "../data/seedPrompts";
import { createId } from "../lib/storage";
import { useLocalStorage } from "./useLocalStorage";

const STORAGE_KEY = "promptdeck.prompts.v1";

export type SortKey = "recent" | "title" | "favorite";

export interface PromptFilters {
  search: string;
  category: CategoryId | "all";
  favoritesOnly: boolean;
  sort: SortKey;
}

export interface PromptDraft {
  title: string;
  body: string;
  category: CategoryId;
  tags: string[];
  note?: string;
}

/**
 * Central store for the deck. Owns persistence and exposes intent-named
 * mutators (add / update / remove / toggleFavorite / replaceAll) plus a
 * memoised, filtered+sorted view for the grid.
 */
export function usePrompts() {
  const [prompts, setPrompts] = useLocalStorage<Prompt[]>(
    STORAGE_KEY,
    SEED_PROMPTS,
  );

  const add = useCallback(
    (draft: PromptDraft) => {
      const now = Date.now();
      const prompt: Prompt = {
        ...draft,
        id: createId(),
        favorite: false,
        createdAt: now,
        updatedAt: now,
      };
      setPrompts((prev) => [prompt, ...prev]);
      return prompt;
    },
    [setPrompts],
  );

  const update = useCallback(
    (id: string, draft: PromptDraft) => {
      setPrompts((prev) =>
        prev.map((p) =>
          p.id === id ? { ...p, ...draft, updatedAt: Date.now() } : p,
        ),
      );
    },
    [setPrompts],
  );

  const remove = useCallback(
    (id: string) => {
      setPrompts((prev) => prev.filter((p) => p.id !== id));
    },
    [setPrompts],
  );

  const toggleFavorite = useCallback(
    (id: string) => {
      setPrompts((prev) =>
        prev.map((p) =>
          p.id === id ? { ...p, favorite: !p.favorite } : p,
        ),
      );
    },
    [setPrompts],
  );

  /** Merge imported prompts, de-duplicating by id (imported wins). */
  const merge = useCallback(
    (incoming: Prompt[]) => {
      setPrompts((prev) => {
        const byId = new Map(prev.map((p) => [p.id, p]));
        for (const p of incoming) byId.set(p.id, p);
        return [...byId.values()].sort((a, b) => b.updatedAt - a.updatedAt);
      });
    },
    [setPrompts],
  );

  const resetToSeed = useCallback(() => {
    setPrompts(SEED_PROMPTS);
  }, [setPrompts]);

  /** All tags currently in use, sorted by frequency then alphabetically. */
  const allTags = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of prompts) {
      for (const tag of p.tags) counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
    return [...counts.entries()]
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map(([tag]) => tag);
  }, [prompts]);

  const select = useCallback(
    (filters: PromptFilters): Prompt[] => {
      const q = filters.search.trim().toLowerCase();
      const filtered = prompts.filter((p) => {
        if (filters.favoritesOnly && !p.favorite) return false;
        if (filters.category !== "all" && p.category !== filters.category)
          return false;
        if (q) {
          const haystack = (
            p.title +
            " " +
            p.body +
            " " +
            p.tags.join(" ")
          ).toLowerCase();
          if (!haystack.includes(q)) return false;
        }
        return true;
      });

      const sorted = [...filtered];
      switch (filters.sort) {
        case "title":
          sorted.sort((a, b) => a.title.localeCompare(b.title));
          break;
        case "favorite":
          sorted.sort(
            (a, b) => Number(b.favorite) - Number(a.favorite) ||
              b.updatedAt - a.updatedAt,
          );
          break;
        default:
          sorted.sort((a, b) => b.updatedAt - a.updatedAt);
      }
      return sorted;
    },
    [prompts],
  );

  const counts = useMemo(() => {
    const byCategory = new Map<string, number>();
    let favorites = 0;
    for (const p of prompts) {
      byCategory.set(p.category, (byCategory.get(p.category) ?? 0) + 1);
      if (p.favorite) favorites += 1;
    }
    return { total: prompts.length, favorites, byCategory };
  }, [prompts]);

  return {
    prompts,
    allTags,
    counts,
    add,
    update,
    remove,
    toggleFavorite,
    merge,
    resetToSeed,
    select,
  };
}
