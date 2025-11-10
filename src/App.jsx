import React, { useEffect, useState } from "react"
import GoalGrid from "./components/GoalGrid"
import ProgressBar from "./components/ProgressBar"
import ThemeToggle from "./components/ThemeToggle"

const STORAGE_KEY = "goalGridData_v1"
const THEME_KEY = "goalGridTheme_v1"

function defaultGrid() {
  return Array.from({ length: 36 }).map((_, i) => ({ id: i, name: `Goal ${i + 1}`, state: 0 }))
}

export default function App() {
  const [tiles, setTiles] = useState(() => {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || defaultGrid() } catch { return defaultGrid() }
  })
  const [theme, setTheme] = useState(() => localStorage.getItem(THEME_KEY) || "light")

  useEffect(() => localStorage.setItem(STORAGE_KEY, JSON.stringify(tiles)), [tiles])
  useEffect(() => { document.documentElement.classList.toggle("dark", theme === "dark"); localStorage.setItem(THEME_KEY, theme) }, [theme])

  const updateTile = (id, updater) => setTiles(p => p.map(t => t.id === id ? { ...t, ...updater(t) } : t))
  const resetAll = () => { if (confirm("Reset all goals to default?")) setTiles(defaultGrid()) }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-50 via-indigo-50 to-teal-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 p-6">
      <div className="w-full max-w-4xl bg-white/60 dark:bg-black/40 backdrop-blur-lg rounded-2xl shadow-2xl p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-semibold">Goal Grid</h1>
            <p className="text-sm text-gray-600 dark:text-gray-300">Visual progress tracker — click tiles to update state, click a label to rename.</p>m          </div>m          <div className="flex items-center gap-3">m            <ThemeToggle theme={theme} setTheme={setTheme} />m            <button onClick={resetAll} className="px-3 py-2 rounded-lg bg-red-100 hover:bg-red-200 text-red-700 text-sm shadow">Reset All</button>
          </div>
        </div>

        <ProgressBar tiles={tiles} />

        <GoalGrid tiles={tiles} updateTile={updateTile} />

        <footer className="mt-4 text-xs text-gray-500 dark:text-gray-400 text-right">Saved locally  No external services</footer>
      </div>
    </div>
  )
}
