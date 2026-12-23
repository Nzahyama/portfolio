import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

type ThemeName = "nzahyama-light" | "nzahyama-dark";

const STORAGE_KEY = "portfolio-theme";

export default function ThemeToggle() {
  const [theme, setTheme] = useState<ThemeName>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return saved === "nzahyama-light" ? "nzahyama-light" : "nzahyama-dark";
    } catch {
      return "nzahyama-dark";
    }
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      window.localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Ignore si le stockage local est indisponible hors ligne
    }
  }, [theme]);

  const isDark = theme === "nzahyama-dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "nzahyama-light" : "nzahyama-dark")}
      className="btn btn-ghost btn-sm gap-2 border border-base-300 transition-colors"
      aria-label={isDark ? "Activer nzahyama-light" : "Activer nzahyama-dark"}
      title={isDark ? "Thème nzahyama-dark actif" : "Thème nzahyama-light actif"}
    >
      {isDark ? (
        <>
          <Sun className="w-4 h-4 text-accent" aria-hidden="true" />
          <span className="hidden sm:inline">Light</span>
        </>
      ) : (
        <>
          <Moon className="w-4 h-4 text-primary" aria-hidden="true" />
          <span className="hidden sm:inline">Dark</span>
        </>
      )}
    </button>
  );
}