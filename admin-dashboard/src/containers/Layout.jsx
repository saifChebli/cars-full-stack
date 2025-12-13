import React from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from '../components/Sidebar'

const Layout = () => {
  return (
     <div
      className={`flex h-screen bg-gray-50 dark:bg-gray-900 overflow-hidden transition-colors duration-300`}
    >
      <Sidebar />
      <div className="flex flex-col flex-1 w-full">
        <main className="h-full overflow-y-auto bg-gray-50 dark:bg-gray-900">
          <div className="container grid px-3 sm:px-6 mx-auto">
            <Outlet />
          </div>
        </main>
      </div>
    </div>

  )
}

export default Layout