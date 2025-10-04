import React from 'react'

function Button({ color, title }) {
  return (
     <button
      className="px-6 py-4 rounded-lg font-semibold transition" style={{backgroundColor:color} }
    >
      {title}
    </button>
  )
}

export default Button
