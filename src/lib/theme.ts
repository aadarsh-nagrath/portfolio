import { useCallback, useEffect, useState } from "react";

export const themes = [
  { id: "dark", label: "Dark" },
  { id: "light", label: "Light" },
] as const;

export type Theme = (typeof themes)[number]["id"];

const storageKey = "theme";
const changeEvent = "themechange";

/** Runs before the first paint so a saved theme never flashes in. */
export const themeScript = `try{var t=localStorage.getItem("${storageKey}"),e=document.documentElement;if(t==="light")e.classList.remove("dark");if(t)e.dataset.theme=t}catch(_){}`;

export function isTheme(value: string | undefined): value is Theme {
  return themes.some((theme) => theme.id === value);
}

export function useTheme() {
  const [theme, setThemeState] = useState<Theme>("dark");

  useEffect(() => {
    const read = () => {
      const current = document.documentElement.dataset["theme"];
      setThemeState(isTheme(current) ? current : "dark");
    };
    read();
    window.addEventListener(changeEvent, read);
    return () => window.removeEventListener(changeEvent, read);
  }, []);

  const setTheme = useCallback((next: Theme) => {
    const root = document.documentElement;
    root.classList.toggle("dark", next !== "light");
    root.dataset["theme"] = next;
    try {
      localStorage.setItem(storageKey, next);
    } catch {
      // Private browsing can refuse storage; the theme then lasts until the page closes.
    }
    window.dispatchEvent(new Event(changeEvent));
  }, []);

  return { theme, setTheme };
}
