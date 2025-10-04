
import './App.css'
import { Outlet } from 'react-router-dom'
import Header from './components/Header/Header'
import Cards from './components/Header/Cards'
import Render from './components/Specialist/Render'
import Drender from './components/Doctor/Drender'
import Home from './components/Home/Home'
import Footer from './components/Footer/Footer'



function App() {
 
  

  return (

    <>
    <Header/>
    <Outlet/>
    <Footer/>
    {/* 
    <Render/>
    <Drender/> */}
    {/* <Home/> */}

    
    
    </>
  )
}

export default App
