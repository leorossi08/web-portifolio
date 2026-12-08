import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import "../styles/Navbar.css";

export const ThemeToggle = () => {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window !== "undefined") {
      const storedTheme = localStorage.getItem("theme");
      return storedTheme !== "light";
    }
    return true;
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (isDarkMode) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDarkMode]);

  const toggleTheme = () => {
    setIsDarkMode((prev) => !prev);
  };

  return (
    <button
      onClick={toggleTheme}
      className="icon-toggle-btn"
      aria-label="Toggle theme"
    >
      {isDarkMode ? (
        <Sun className="theme-icon theme-icon--sun" />
      ) : (
        <Moon className="theme-icon theme-icon--moon" />
      )}
    </button>
  );
};
