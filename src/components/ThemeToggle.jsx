import React from "react"

export default function ThemeToggle({ theme, setTheme }) {
  return (
    <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}
      className="px-3 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-sm shadow">
      {theme === "light" ? "Dark" : "Light"}
    </button>
  )
}
