import React from 'react'
import Container from './Container'

function Render() {
  return (
    <div className='rounded-4xl  text-white m-3' style={{backgroundColor:"#7bdcb5"}} >
        <div className='mt-2.5'>
            <p className='font-bold text-4xl text-center p-2 underline-offset-auto '>Our Centres of Excellence

            </p>
        </div>
        <div className='flex flex-wrap gap-3.5 justify-center-safe p-3'>
        <Container title="Cardiac Science" />
        <Container title="Cardiac Science" />
        <Container title="Cardiac Science" />
                <Container title="Cardiac Science" />
        <Container title="Cardiac Science" /> 
        
        </div>
        
        <div className='flex flex-wrap gap-3.5 justify-center-safe p-3'>
        <Container title="Cardiac Science" />
        <Container title="Cardiac Science" />
        <Container title="Cardiac Science" />
                <Container title="Cardiac Science" />
        <Container title="Cardiac Science" />
        
        </div>
        
        <div className='flex flex-wrap gap-3.5 justify-center-safe p-3'>
        <Container title="Cardiac Science" />
        <Container title="Cardiac Science" />
        <Container title="Cardiac Science" />
                <Container title="Cardiac Science" />
        <Container title="Cardiac Science" />
        
        </div>
      
    </div>
  )
}

export default Render
