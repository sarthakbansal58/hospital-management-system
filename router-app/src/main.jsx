import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './components/Home/Home.jsx'
import Drender from './components/Doctor/Drender.jsx'
import Render from './components/Specialist/Render.jsx'
const router=createBrowserRouter([
  {
    path:"/",
    element:<App/>,
    children:[
      {path:"",
        element:<Home/>

      },{
        path:"ourdoctors",
        element:<Drender/>
      }
      ,{
        path:"specialist",
        element:<Render/>
      },{
        path:"contact",
        element:<Home/>
      }
    ]

  }

])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
    <RouterProvider router={router}/>
  </StrictMode>,
)
