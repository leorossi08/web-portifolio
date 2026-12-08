import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { LanguageToggle } from "./LanguageToggle";
import { ThemeToggle } from "./ThemeToggle";
import "../styles/Navbar.css";

export const Navbar = () => {
  const { t } = useTranslation();

  const navItems = [
    { name: "nav.home", href: "#hero" },
    { name: "nav.about", href: "#about" },
    { name: "nav.skills", href: "#skills" },
    { name: "nav.projects", href: "#projects" },
    { name: "nav.contact", href: "#contact" },
  ];

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    const onKey = (e) => e.key === "Escape" && setIsMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isMenuOpen]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header>
      <nav
        className={cn(
          "navbar",
          isScrolled && "navbar--scrolled",
          isMenuOpen && "navbar--menu-open"
        )}
        aria-label="Primary navigation"
      >
      <div className="navbar-container">
        <a className="navbar-brand" href="#hero">
          <span className="navbar-brand-text text-glow">Léo Rossi</span>
        </a>

        {/* Desktop Nav */}
        <div className="navbar-desktop">
          {navItems.map((item, key) => (
            <a key={key} href={item.href} className="navbar-link">
              {t(item.name)}
            </a>
          ))}
          <div className="navbar-controls">
            <LanguageToggle />
            <ThemeToggle />
          </div>
        </div>

        {/* Mobile Nav Toggle */}
        <button
          onClick={() => setIsMenuOpen((prev) => !prev)}
          className="navbar-menu-toggle"
          aria-label={isMenuOpen ? "Close Menu" : "Open Menu"}
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile Menu */}
        <div
          className={cn(
            "navbar-mobile-menu",
            isMenuOpen && "navbar-mobile-menu--open"
          )}
        >
          <div className="navbar-mobile-links">
            {navItems.map((item, key) => (
              <a
                key={key}
                href={item.href}
                className="navbar-link"
                onClick={() => setIsMenuOpen(false)}
              >
                {t(item.name)}
              </a>
            ))}
            <div className="navbar-mobile-controls">
              <LanguageToggle />
              <ThemeToggle />
            </div>
          </div>
        </div>
      </div>
      </nav>
    </header>
  );
};
