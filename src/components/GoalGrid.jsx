import React from "react"
import GoalTile from "./GoalTile"

export default function GoalGrid({ tiles, updateTile }) {
  return (
    <div className="mt-6 grid grid-cols-6 gap-4">
      {tiles.map(tile => <GoalTile key={tile.id} tile={tile} updateTile={updateTile} />)}
    </div>
  )
}
