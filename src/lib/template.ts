/**
 * Lightweight `{{variable}}` template engine.
 *
 * Variables are written as `{{name}}` inside a prompt body. The same name can
 * appear multiple times; it is only collected once. Whitespace inside the
 * braces is tolerated, so `{{ topic }}` and `{{topic}}` are the same variable.
 */

const VARIABLE_PATTERN = /\{\{\s*([\w一-龥-]+)\s*\}\}/g;

/** Return the unique variable names used in a prompt body, in first-seen order. */
export function extractVariables(body: string): string[] {
  const seen = new Set<string>();
  const result: string[] = [];
  for (const match of body.matchAll(VARIABLE_PATTERN)) {
    const name = match[1];
    if (!seen.has(name)) {
      seen.add(name);
      result.push(name);
    }
  }
  return result;
}

/**
 * Replace every `{{name}}` with the matching value. Missing or empty values
 * fall back to the original `{{name}}` token so the user can still see what is
 * left to fill in.
 */
export function renderTemplate(
  body: string,
  values: Record<string, string>,
): string {
  return body.replace(VARIABLE_PATTERN, (token, rawName: string) => {
    const value = values[rawName];
    return value && value.trim() !== "" ? value : token;
  });
}

/** True when the body still contains at least one unfilled `{{variable}}`. */
export function hasUnfilledVariables(rendered: string): boolean {
  VARIABLE_PATTERN.lastIndex = 0;
  return VARIABLE_PATTERN.test(rendered);
}
