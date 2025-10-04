import React from 'react'
import Button from './Button'
import sampleimg from './img/unsplash_279xIHymPYY.png'
import Cards from '../Header/Cards'

function Home() {
  return (
    <div className='' style={{backgroundColor:"lightblue"}}>
        <div className='justify-center p-6'>
            <div className='flex gap-3 '>
                <div className='gap-45'>
                     <div className='text-7xl mt-6 p-5 text-white leading-relaxed'>
                The hospital that cares for life and humanity

            </div>
                <Button  title="Search More " color="#d3f3f1"/>
                
            </div>
           
            <img src={sampleimg} alt="img" className='w-110 h-130 rounded-lg object-cover p-3.5'/>
            </div>
            
        </div>
        <div className='justify-between mx-4 bg-blue-300 rounded-2xl h-auto' >
      <h2 className='text-center text-7xl text-white mt-3 mb-4'>Facilities we provide </h2>
      <div className='flex justify-center-safe'>
         <Cards title="see our facilities" />
         <Cards title="see our facilities" color="red" bgc="pink"/>
         <Cards title="see our facilities" />
         <Cards title="see our facilities" />
      </div>
 
    </div>
        </div>




        
  )
}

export default Home
