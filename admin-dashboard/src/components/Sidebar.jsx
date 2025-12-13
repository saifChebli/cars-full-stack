import React from 'react'
import { Link } from 'react-router-dom'

const Sidebar = () => {
  return (
    <div className='p-8 bg-gradient-to-b from-gray-100 to-gray-300 shadow-md h-screen w-60'>
        <div className='font-bold text-3xl'>Cars</div>
        <ul className='flex flex-col gap-4 mt-4'>
            <Link to="/category">Category</Link>
            <Link to="/add-product">Add Products</Link>
        </ul>
    </div>
  )
}

export default Sidebar