import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Main from './Componets/Main/Main.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './Componets/Home/Home.jsx'
import About from './Componets/About/About.jsx'


const router = createBrowserRouter([
  {
    path : '/',
    element : <Main></Main>,
 children : [
  {
    path : 'home',
    element : <Home></Home>
  }, 
  {
    path : 'about',
    element : <About></About>
  }
 ]
  }
])


createRoot(document.getElementById('root')).render(
  <StrictMode>
 <RouterProvider router={router}></RouterProvider>
  </StrictMode>,
)
