import React from 'react'
import Doctorcard from './Doctorcard'

function Drender() {
  return (
    <div className=' rounded-3xl m-3 ' style={{backgroundColor:"#69b8b1"}}>
        <div className=' mt-3.5'>
            <p className='text-3xl text-center font-bold text-white'>our Doctors</p>
        </div>
       <div className='flex justify-center-safe gap-4 m-3'>
         <Doctorcard  name="john doe" specialization="Orthopedics" experience="3" contact="750XXXXXXX" image="https://t4.ftcdn.net/jpg/01/34/29/31/360_F_134293169_ymHT6Lufl0i94WzyE0NNMyDkiMCH9HWx.jpg" />
         <Doctorcard  name="john doe" specialization="Orthopedics" experience="3" contact="750XXXXXXX" image="https://t4.ftcdn.net/jpg/01/34/29/31/360_F_134293169_ymHT6Lufl0i94WzyE0NNMyDkiMCH9HWx.jpg" />
         <Doctorcard  name="john doe" specialization="Orthopedics" experience="3" contact="750XXXXXXX" image="https://t4.ftcdn.net/jpg/01/34/29/31/360_F_134293169_ymHT6Lufl0i94WzyE0NNMyDkiMCH9HWx.jpg" />
         <Doctorcard  name="john doe" specialization="Orthopedics" experience="3" contact="750XXXXXXX" image="https://t4.ftcdn.net/jpg/01/34/29/31/360_F_134293169_ymHT6Lufl0i94WzyE0NNMyDkiMCH9HWx.jpg" />
         

       </div>
              <div className='flex justify-center-safe gap-4 m-3'>
         <Doctorcard  name="john doe" specialization="Orthopedics" experience="3" contact="750XXXXXXX" image="https://t4.ftcdn.net/jpg/01/34/29/31/360_F_134293169_ymHT6Lufl0i94WzyE0NNMyDkiMCH9HWx.jpg" />
         <Doctorcard  name="john doe" specialization="Orthopedics" experience="3" contact="750XXXXXXX" image="https://t4.ftcdn.net/jpg/01/34/29/31/360_F_134293169_ymHT6Lufl0i94WzyE0NNMyDkiMCH9HWx.jpg" />
         <Doctorcard  name="john doe" specialization="Orthopedics" experience="3" contact="750XXXXXXX" image="https://t4.ftcdn.net/jpg/01/34/29/31/360_F_134293169_ymHT6Lufl0i94WzyE0NNMyDkiMCH9HWx.jpg" />
         <Doctorcard  name="john doe" specialization="Orthopedics" experience="3" contact="750XXXXXXX" image="https://t4.ftcdn.net/jpg/01/34/29/31/360_F_134293169_ymHT6Lufl0i94WzyE0NNMyDkiMCH9HWx.jpg" />
         

       </div>
      
    </div>
  )
}

export default Drender
