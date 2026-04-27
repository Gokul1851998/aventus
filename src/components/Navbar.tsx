// src/components/Navbar.tsx
import { Link } from "react-router-dom";
import { useConfig } from "../hooks/useConfig";
import { useTheme } from "../hooks/useTheme";

const Navbar = () => {
  const { config } = useConfig();
  const { isDarkMode, toggleTheme } = useTheme();

  return (
    <nav
      className="sticky top-0 z-50 backdrop-blur-lg border-b shadow-sm transition-colors duration-300"
      style={{
        backgroundColor:
          "color-mix(in srgb, var(--c3olor-surface) 80%, transparent)",
        borderColor: "var(--color-border)",

        borderRadius: "var(--border-radius)",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 h-3 flex items-center justify-between">
        <div
          className="text-xl font-extrabold tracking-tight"
          style={{ color: "var(--color-primary)" }}
        >
          Modular<span style={{ color: "var(--color-text)" }}>App</span>
        </div>

        <div className="flex items-center gap-8">
          <ul className="flex gap-6 font-medium text-sm">
            {config.navigation.map((item) => (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className="hover:opacity-70 transition-opacity"
                  style={{ color: "var(--color-text)" }}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <button
            onClick={toggleTheme}
            className="p-1 text-xs rounded-full border transition-all hover:scale-105 active:scale-95"
            style={{
              borderColor: "var(--color-border)",
              backgroundColor: "var(--color-bg)",
              color: "var(--color-text)",
            }}
            aria-label="Toggle Theme"
          >
            {isDarkMode ? "🌙" : "☀️"}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
