/** A single reusable prompt stored in the deck. */
export interface Prompt {
  id: string;
  title: string;
  /** The prompt body. May contain `{{variables}}` to be filled at run time. */
  body: string;
  category: CategoryId;
  tags: string[];
  favorite: boolean;
  /** Optional short note describing when to use this prompt. */
  note?: string;
  createdAt: number;
  updatedAt: number;
}

/** Built-in categories. Kept as a const so the UI and data stay in sync. */
export const CATEGORIES = [
  { id: "writing", label: "Writing", emoji: "✍️" },
  { id: "coding", label: "Coding", emoji: "💻" },
  { id: "study", label: "Study", emoji: "📚" },
  { id: "social", label: "Social Media", emoji: "📱" },
  { id: "productivity", label: "Productivity", emoji: "⚡" },
  { id: "other", label: "Other", emoji: "🗂️" },
] as const;

export type CategoryId = (typeof CATEGORIES)[number]["id"];

/** Shape of the JSON file produced by "Export" and consumed by "Import". */
export interface ExportBundle {
  app: "promptdeck";
  version: number;
  exportedAt: string;
  prompts: Prompt[];
}
