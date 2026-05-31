import type { ExportBundle, Prompt } from "../types";
import { CATEGORIES } from "../types";

const EXPORT_VERSION = 1;

/** Stable id generator that works in every browser (no crypto.randomUUID dep). */
export function createId(): string {
  return (
    Date.now().toString(36) + Math.random().toString(36).slice(2, 8)
  ).toUpperCase();
}

const VALID_CATEGORIES = new Set(CATEGORIES.map((c) => c.id));

/** Narrow unknown JSON into a trusted Prompt, dropping anything malformed. */
function coercePrompt(raw: unknown): Prompt | null {
  if (typeof raw !== "object" || raw === null) return null;
  const r = raw as Record<string, unknown>;
  if (typeof r.title !== "string" || typeof r.body !== "string") return null;

  const now = Date.now();
  const category =
    typeof r.category === "string" && VALID_CATEGORIES.has(r.category as never)
      ? (r.category as Prompt["category"])
      : "other";

  return {
    id: typeof r.id === "string" ? r.id : createId(),
    title: r.title.slice(0, 120),
    body: r.body,
    category,
    tags: Array.isArray(r.tags)
      ? r.tags.filter((t): t is string => typeof t === "string").slice(0, 12)
      : [],
    favorite: r.favorite === true,
    note: typeof r.note === "string" ? r.note : undefined,
    createdAt: typeof r.createdAt === "number" ? r.createdAt : now,
    updatedAt: typeof r.updatedAt === "number" ? r.updatedAt : now,
  };
}

/** Build the JSON payload for download. */
export function buildExportBundle(prompts: Prompt[]): ExportBundle {
  return {
    app: "promptdeck",
    version: EXPORT_VERSION,
    exportedAt: new Date().toISOString(),
    prompts,
  };
}

/**
 * Parse an imported file. Throws a human-readable error on anything we cannot
 * recognise so the UI can show a meaningful toast.
 */
export function parseImport(text: string): Prompt[] {
  let data: unknown;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error("The file is not valid JSON.");
  }

  // Accept either a full bundle or a bare array of prompts.
  const rawPrompts = Array.isArray(data)
    ? data
    : (data as Record<string, unknown>)?.prompts;

  if (!Array.isArray(rawPrompts)) {
    throw new Error("No prompts found in this file.");
  }

  const prompts = rawPrompts
    .map(coercePrompt)
    .filter((p): p is Prompt => p !== null);

  if (prompts.length === 0) {
    throw new Error("The file contained no valid prompts.");
  }

  return prompts;
}
