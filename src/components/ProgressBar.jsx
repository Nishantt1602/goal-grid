import React from "react"
import { motion } from "framer-motion"

export default function ProgressBar({ tiles }) {
  const total = tiles.length
  const complete = tiles.filter(t => t.state === 2).length
  const percent = Math.round((complete / total) * 100)
  return (
    <div className="mb-4">
      <div className="flex justify-between text-sm mb-2">
        <span>Progress</span><span>{complete}/{total} • {percent}%</span>
      </div>
      <div className="w-full bg-gray-200 dark:bg-gray-700 h-3 rounded-full overflow-hidden">
        <motion.div initial={{width:0}} animate={{width:`${percent}%`}}
          transition={{type:'spring',stiffness:120,damping:20}}
          className="h-3 bg-gradient-to-r from-yellow-400 via-green-300 to-green-500"/>
      </div>
    </div>
  )
}
