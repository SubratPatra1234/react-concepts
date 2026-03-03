import React from 'react'
import { FaBars, FaInstagram, FaPlus, FaRegHeart } from 'react-icons/fa'
import { FaRegSquareCaretRight } from 'react-icons/fa6'
import { IoIosShareAlt, IoMdHome } from 'react-icons/io'
import { IoSearch } from 'react-icons/io5'
import { LuAudioLines } from 'react-icons/lu'
import { PiDropboxLogoBold } from 'react-icons/pi'
import { RiCompass3Line } from 'react-icons/ri'

const Iconpage = () => {
  const icons = [
    {
      icon : <FaInstagram />
    },
    {
      icon : <IoMdHome />
    },
    {
      icon : <FaRegSquareCaretRight />
    },
    {
      icon : <IoIosShareAlt />
    },
    {
      icon : <IoSearch />
    },
    {
      icon : <RiCompass3Line />
    },
    {
      icon : <FaRegHeart />
    },
    {
      icon : <FaPlus />
    },
    {
      icon : <LuAudioLines />
    },
    {
      icon : <FaBars />
    },
    {
      icon : <PiDropboxLogoBold />
    }

  ]
  return (
    <div className='w-[20%] h-full'>
      <ul className='flex flex-col gap-6 p-4 text-3xl'>
        
        {
          icons.map((ele,index)=>{
            return (
              <li key={index}>{ele.icon}</li>
            )
          })
        }
      </ul>
      <div className='w-[40px] h-[40px] rounded-full ml-4'>
        <img src="https://media.istockphoto.com/id/1369199360/photo/portrait-of-a-handsome-young-businessman-working-in-office.jpg?s=2048x2048&w=is&k=20&c=R_Neuu8r9szb2yH56Ck9q9Tfd3kLFWClJGp_riHSKEE=" alt="" className='w-full h-full  rounded-full'/>
      </div>
    </div>
  )
}

export default Iconpage
