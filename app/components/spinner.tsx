import React from 'react'

export default function Spinner() {
  return (<div>
    <div className="flex items-center justify-center space-x-2 animate-pulse">
    <div className="w-3 h-3 bg-blue-400 rounded-full"></div>
    <div className="w-3 h-3 bg-blue-400 rounded-full"></div>
    <div className="w-3 h-3 bg-blue-400 rounded-full"></div>
</div>
</div>
  )
}
