import React from 'react'
import { RouterProvider } from 'react-router-dom'
import router from './Router'
import { Toaster } from 'react-hot-toast'

export default function App() {
  return (
    <div>
      <RouterProvider router={router}/>
      <Toaster/>
    </div>
  )
}
