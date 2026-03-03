import React from 'react'
import Home from './pages/Home'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './comonents/Layout'
import About from './pages/About'
import Projects from './pages/Projects'
import Contact from './pages/Contact'
import Logo from './pages/Logo'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import PrivateRounting from './privaterounting/PrivateRounting'

const RouterLayout = () => {
  const routes = createBrowserRouter([
    {
      path:"/",
      element:<Layout/>,
      children:[
        {
          path:"/home",
          element:<Home/>
        },
        {
          path:"/about",
          element:<About/>
        },
        {
          path:"/projects",
          element:<Projects/>
        },
        {
          path:"/contact",
          element:<Contact/>
        },
        {
          path:"/logo",
          element:<Logo/>
        },
        {
          path :"/login",
          element:<Login/>
        },
        {
          path:"/dashboard",
          element:<PrivateRounting>
            <Dashboard/>
          </PrivateRounting>
        }
      ]
    }
  ])
  return <RouterProvider router={routes}/>
}

export default RouterLayout
