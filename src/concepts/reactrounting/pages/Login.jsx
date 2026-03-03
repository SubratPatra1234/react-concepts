import React, { useState } from 'react'
import { AiOutlineEyeInvisible } from 'react-icons/ai';
import { IoEyeOutline } from 'react-icons/io5';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const[passwordIcon,setpasswordIcon]=useState(false)
  const navigate=useNavigate()
  const [formdata,setFormdata]=useState({
    email:"",
    password:""
  })

  const handelInput =(e)=>{
    const{name,value}=e.target;
    setFormdata({...formdata,[name]:value})
  }

  const handelForm = (e) =>{
    e.preventDefault()
    localStorage.setItem("jwt_token",JSON.stringify("vgjgsxuxjsbx"))
    navigate("/dashboard")
  }
  return (
  <div className="min-h-screen flex items-center justify-center bg-gray-100">
      
      <div className="w-full max-w-md bg-white p-8 rounded-lg shadow-lg">
        
        <h2 className="text-3xl font-bold text-center mb-6">Login</h2>

        <form onSubmit={handelForm}>

          <div className="mb-4">
            <label htmlFor="email" className="block mb-2 font-medium">
              Email
            </label>
            <input
              type="email"
              id="email"
              placeholder="Enter your email"
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
              onChange={handelInput}
              value={formdata.email}
              name='email'
            />
          </div>

          <div className="mb-6 relative">
            <label htmlFor="password" className="block mb-2 font-medium">
              Password
            </label>
            <input
              type="password"
              id="password"
              placeholder="Enter your password"
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
              onChange={handelInput}
              value={formdata.password}
              name='password'
            />
            
            <div className='absolute top-11 right-7 cursor-pointer flex items-center justify-center ' onClick={()=>setpasswordIcon(!passwordIcon)}>
              {
                passwordIcon?<AiOutlineEyeInvisible size={20} />:<IoEyeOutline size={20}/>
              }

            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600 transition"
          >
            Login
          </button>

        </form>

        <p className="text-center mt-4">
          Don't have an account?{" "}
          <span className="text-blue-500 cursor-pointer hover:underline">
            Sign Up
          </span>
        </p>

      </div>
    </div>
  )
}

export default Login
