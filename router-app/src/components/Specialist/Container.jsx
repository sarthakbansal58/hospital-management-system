import React from 'react'

function Container({ title, image }) {
  return (
    <div className="w-80 h-80  bg-white rounded-xl shadow-md p-3 text-center m-3  hover:shadow-lg transition-all duration-300" onMouseEnter={(e) => e.currentTarget.style.backgroundColor = "#00d084"} onMouseLeave={(e) => e.currentTarget.style.backgroundColor = "#fff9f9"}>
      {/* Title */}
      <h2 className="text-xl font-bold text-gray-800 mb-4">{title}</h2>

      {/* Image */}
      <div className="w-full h-48 flex items-center justify-center bg-gray-100 rounded-lg overflow-hidden">
        {image ? (
          <img src={image} alt={title} className="h-full object-contain" />
        ) : (
          <span className="text-gray-400">Image goes here</span>
        )}
      </div>
    </div>
  )
}

export default Container
