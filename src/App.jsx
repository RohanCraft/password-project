import React from 'react'
import "./App.css"
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ErrorPage from './pages/ErrorPage';
import Dashboard from './components/Dashboard';
import AddPassword from './components/AddPassword';
import DefaultHome from './components/DefaultHome';
import Contact from './components/Contact';


const App = () => {

  const router = createBrowserRouter([
    {
      path: "/",
      element: <Home />,
      errorElement: <ErrorPage />,
      children: [
        {
          path: '/',
          element: <DefaultHome />,
          errorElement: <ErrorPage />
        },
        {
          path: 'dashboard',
          element: <Dashboard />,
          errorElement: <ErrorPage />
        },
        {
          path: 'addpassword',
          element: <AddPassword />,
          errorElement: <ErrorPage />
        },
        {
          path: 'contact',
          element: <Contact />,
          errorElement: <ErrorPage />
        }
      ]
    },
    {
      path: "/login",
      element: <Login />
    },
    {
      path: "/signup",
      element: <Signup />
    }
  ])

  return (
    <div>
      <RouterProvider router={router} />
    </div>
  )
}

export default App
