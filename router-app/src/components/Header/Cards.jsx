import React from 'react'

function Cards({ title ,color,bgc}) {
  return (
    <div className="max-w-sm bg-blue-100 rounded-xl p-8 m-4 text-center shadow-sm hover:shadow-md transition" style={{backgroundColor:bgc}} >
      <h2 className="text-lg font-bold text-blue-800" style={{color:color}}>{title}</h2>
      
    </div>
  )
}

export default Cards
