import { useEffect, useMemo, useState } from "react";
import { Check, Copy } from "lucide-react";
import { Modal } from "./Modal";
import type { Prompt } from "../types";
import {
  extractVariables,
  hasUnfilledVariables,
  renderTemplate,
} from "../lib/template";

interface RunModalProps {
  prompt: Prompt | null;
  onClose: () => void;
  onCopy: (text: string) => Promise<boolean> | boolean;
}

/**
 * "Run" a prompt: collect values for each `{{variable}}`, preview the rendered
 * result live, and copy it to the clipboard.
 */
export function RunModal({ prompt, onClose, onCopy }: RunModalProps) {
  const variables = useMemo(
    () => (prompt ? extractVariables(prompt.body) : []),
    [prompt],
  );
  const [values, setValues] = useState<Record<string, string>>({});
  const [copied, setCopied] = useState(false);

  // Reset inputs each time a different prompt is opened.
  useEffect(() => {
    setValues({});
    setCopied(false);
  }, [prompt]);

  if (!prompt) return null;

  const rendered = renderTemplate(prompt.body, values);
  const incomplete = hasUnfilledVariables(rendered);

  async function handleCopy() {
    const ok = await onCopy(rendered);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  }

  return (
    <Modal
      open={!!prompt}
      onClose={onClose}
      title={prompt.title}
      subtitle={
        variables.length
          ? `Fill in ${variables.length} variable(s), then copy.`
          : "Ready to copy."
      }
      footer={
        <>
          <span className="mr-auto text-xs text-slate-400">
            {rendered.length} characters
          </span>
          <button onClick={onClose} className="btn-outline">
            Close
          </button>
          <button onClick={handleCopy} className="btn-primary">
            {copied ? (
              <>
                <Check className="h-4 w-4" /> Copied
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" /> Copy prompt
              </>
            )}
          </button>
        </>
      }
    >
      <div className="flex flex-col gap-4">
        {variables.length > 0 && (
          <div className="grid gap-3">
            {variables.map((name) => (
              <label key={name} className="block">
                <span className="mb-1 block text-sm font-semibold text-slate-700 dark:text-slate-200">
                  {name}
                </span>
                <textarea
                  className="input min-h-[2.5rem] resize-y"
                  rows={1}
                  placeholder={`Enter ${name}…`}
                  value={values[name] ?? ""}
                  onChange={(e) =>
                    setValues((v) => ({ ...v, [name]: e.target.value }))
                  }
                />
              </label>
            ))}
          </div>
        )}

        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">
              Preview
            </span>
            {incomplete && (
              <span className="chip bg-amber-50 text-amber-600 dark:bg-amber-500/15 dark:text-amber-300">
                Some variables still empty
              </span>
            )}
          </div>
          <pre className="max-h-72 overflow-auto whitespace-pre-wrap rounded-xl bg-slate-50 p-4 font-mono text-xs leading-relaxed text-slate-700 dark:bg-slate-950 dark:text-slate-300">
            {rendered}
          </pre>
        </div>
      </div>
    </Modal>
  );
}
