import React, { useState, useRef, useEffect } from "react"
import { motion } from "framer-motion"

const stateStyles = [
  "bg-gray-200 dark:bg-gray-700 text-gray-700",
  "bg-yellow-100 dark:bg-yellow-700/30 text-yellow-900",
  "bg-green-100 dark:bg-green-700/40 text-green-900"
]

export default function GoalTile({ tile, updateTile }) {
  const [editing, setEditing] = useState(false)
  const inputRef = useRef(null)

  useEffect(() => { if (editing) inputRef.current?.focus() }, [editing])
  const cycle = () => updateTile(tile.id, () => ({ state: (tile.state + 1) % 3 }))
  const save = v => { updateTile(tile.id, () => ({ name: v.trim() || tile.name })); setEditing(false) }

  return (
    <motion.div layout whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
      className={`rounded-xl p-3 shadow-sm ${stateStyles[tile.state]} flex flex-col justify-between min-h-[80px]`}>
      <button onClick={cycle} className="text-xs opacity-80">{["Incomplete","In Progress","Complete"][tile.state]}</button>
      {!editing
        ? <h3 className="font-medium cursor-text" onClick={() => setEditing(true)}>{tile.name}</h3>
        : <input ref={inputRef} defaultValue={tile.name} onBlur={e=>save(e.target.value)} className="rounded-md p-1 text-sm w-full" />}
    </motion.div>
  )
}
