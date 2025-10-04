import React from 'react'

function Doctorcard({ image, name, specialization, experience, contact }) {
  return (
    <div className="w-90 h-90  bg-white rounded-xl shadow-md overflow-hidden 
                    hover:shadow-xl transition-shadow duration-300 p-5 text-center">
      
      <div className="w-32 h-32 mx-auto rounded-full overflow-hidden mb-4">
        {image?(<img src={image} alt={name} className="w-full h-full object-cover" />):(<span className="text-gray-400">Image goes here</span>)}
      </div>

      
      <h2 className="text-xl font-bold text-gray-800">{name}</h2>
      <p className="text-gray-600 mt-1">{specialization}</p>
      {experience && <p className="text-gray-500 mt-1">{experience} years experience</p>}
      {contact && <p className="text-gray-500 mt-1">{contact}</p>}

      
      <button className="mt-4 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition">
        Book Appointment
      </button>
    </div>
  )
}

export default Doctorcard
