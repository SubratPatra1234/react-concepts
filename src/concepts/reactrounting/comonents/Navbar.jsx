import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
     <div className="w-full bg-gradient-to-l from-[#fb7185] via-[#a21caf] to-[#6366f1] text-white px-8 py-4 flex items-center justify-around">

      
      <div className="text-2xl font-bold cursor-pointer">
        <Link to="/logo">Logo</Link>
      </div>

      
      <ul className="flex items-center justify-evenly gap-8 text-lg font-medium">
        <li className="hover:text-blue-400 cursor-pointer  p-4"><Link to="/home">Home</Link></li>
        <li className="hover:text-blue-400 cursor-pointer  p-4"><Link to="/about">About</Link></li>
        <li className="hover:text-blue-400 cursor-pointer  p-4"><Link to="/projects">Projects</Link></li>
        <li className="hover:text-blue-400 cursor-pointer  p-4"><Link to="/contact">Contact</Link></li>
      </ul>

     
      <div>
        <button className="bg-blue-200 hover:bg-blue-600 px-5 py-2 rounded-lg font-semibold">
          <Link to={"/login"}>Login</Link>
        </button>
      </div>

    </div>

  )
}

export default Navbar
