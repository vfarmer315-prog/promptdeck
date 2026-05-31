import { useCallback, useEffect } from "react";
import { useLocalStorage } from "./useLocalStorage";

export type Theme = "light" | "dark";

/** Persisted light/dark theme that toggles the `dark` class on <html>. */
export function useTheme(): [Theme, () => void] {
  const prefersDark =
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-color-scheme: dark)").matches;

  const [theme, setTheme] = useLocalStorage<Theme>(
    "promptdeck.theme",
    prefersDark ? "dark" : "light",
  );

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", theme === "dark");
  }, [theme]);

  const toggle = useCallback(() => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  }, [setTheme]);

  return [theme, toggle];
}
