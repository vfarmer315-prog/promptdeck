import { useEffect, useState } from "react";
import { Modal } from "./Modal";
import { CATEGORIES, type CategoryId, type Prompt } from "../types";
import type { PromptDraft } from "../hooks/usePrompts";
import { extractVariables } from "../lib/template";

interface PromptFormProps {
  open: boolean;
  /** When provided, the form edits this prompt; otherwise it creates a new one. */
  initial?: Prompt | null;
  onClose: () => void;
  onSubmit: (draft: PromptDraft) => void;
}

interface FieldErrors {
  title?: string;
  body?: string;
}

const EMPTY: PromptDraft = {
  title: "",
  body: "",
  category: "writing",
  tags: [],
  note: "",
};

export function PromptForm({ open, initial, onClose, onSubmit }: PromptFormProps) {
  const [draft, setDraft] = useState<PromptDraft>(EMPTY);
  const [tagInput, setTagInput] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});

  // Re-seed the form whenever it opens or the target prompt changes.
  useEffect(() => {
    if (!open) return;
    if (initial) {
      setDraft({
        title: initial.title,
        body: initial.body,
        category: initial.category,
        tags: initial.tags,
        note: initial.note ?? "",
      });
    } else {
      setDraft(EMPTY);
    }
    setTagInput("");
    setErrors({});
  }, [open, initial]);

  const variables = extractVariables(draft.body);

  function validate(): boolean {
    const next: FieldErrors = {};
    if (!draft.title.trim()) next.title = "Title is required.";
    if (!draft.body.trim()) next.body = "Prompt body cannot be empty.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function commitTag() {
    const value = tagInput.trim().replace(/^#/, "");
    if (!value) return;
    if (!draft.tags.includes(value) && draft.tags.length < 12) {
      setDraft((d) => ({ ...d, tags: [...d.tags, value] }));
    }
    setTagInput("");
  }

  function handleSubmit() {
    if (!validate()) return;
    onSubmit({
      ...draft,
      title: draft.title.trim(),
      body: draft.body,
      note: draft.note?.trim() || undefined,
    });
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={initial ? "Edit prompt" : "New prompt"}
      subtitle="Use {{double_braces}} to create fill-in variables."
      footer={
        <>
          <button onClick={onClose} className="btn-outline">
            Cancel
          </button>
          <button onClick={handleSubmit} className="btn-primary">
            {initial ? "Save changes" : "Create prompt"}
          </button>
        </>
      }
    >
      <div className="flex flex-col gap-4">
        <Field label="Title" error={errors.title}>
          <input
            className="input"
            placeholder="e.g. Blog post outline generator"
            value={draft.title}
            maxLength={120}
            onChange={(e) => setDraft((d) => ({ ...d, title: e.target.value }))}
            autoFocus
          />
        </Field>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Category">
            <select
              className="input"
              value={draft.category}
              onChange={(e) =>
                setDraft((d) => ({
                  ...d,
                  category: e.target.value as CategoryId,
                }))
              }
            >
              {CATEGORIES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.emoji} {c.label}
                </option>
              ))}
            </select>
          </Field>

          <Field label="Note (optional)">
            <input
              className="input"
              placeholder="When to use this prompt"
              value={draft.note ?? ""}
              maxLength={160}
              onChange={(e) => setDraft((d) => ({ ...d, note: e.target.value }))}
            />
          </Field>
        </div>

        <Field label="Prompt body" error={errors.body}>
          <textarea
            className="input min-h-[180px] resize-y font-mono text-xs leading-relaxed"
            placeholder={"Write the prompt here…\nUse {{topic}}, {{audience}}, etc."}
            value={draft.body}
            onChange={(e) => setDraft((d) => ({ ...d, body: e.target.value }))}
          />
          {variables.length > 0 && (
            <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
              Detected variables:{" "}
              {variables.map((v) => (
                <code
                  key={v}
                  className="mx-0.5 rounded bg-brand-50 px-1.5 py-0.5 text-brand-600 dark:bg-brand-500/15 dark:text-brand-300"
                >
                  {v}
                </code>
              ))}
            </p>
          )}
        </Field>

        <Field label="Tags">
          <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-200 p-2 dark:border-slate-700">
            {draft.tags.map((tag) => (
              <span
                key={tag}
                className="chip bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
              >
                #{tag}
                <button
                  onClick={() =>
                    setDraft((d) => ({
                      ...d,
                      tags: d.tags.filter((t) => t !== tag),
                    }))
                  }
                  className="ml-0.5 text-slate-400 hover:text-red-500"
                  aria-label={`Remove tag ${tag}`}
                >
                  ×
                </button>
              </span>
            ))}
            <input
              className="min-w-[8rem] flex-1 bg-transparent px-1 py-0.5 text-sm outline-none"
              placeholder={draft.tags.length ? "Add tag…" : "Add tags (press Enter)"}
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === ",") {
                  e.preventDefault();
                  commitTag();
                } else if (e.key === "Backspace" && !tagInput && draft.tags.length) {
                  setDraft((d) => ({ ...d, tags: d.tags.slice(0, -1) }));
                }
              }}
              onBlur={commitTag}
            />
          </div>
        </Field>
      </div>
    </Modal>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold text-slate-700 dark:text-slate-200">
        {label}
      </span>
      {children}
      {error && <span className="mt-1 block text-xs text-red-500">{error}</span>}
    </label>
  );
}
