import React from 'react'
import { FaSearch } from "react-icons/fa";
import { RxHamburgerMenu } from "react-icons/rx";
import cat from "../../assets/cat.jpg"
const Icon_Implement = () => {
  return (
    <div>
      <h1><FaSearch size={100} color='red' /></h1>
      <RxHamburgerMenu  size={100} color='black'/>
      <img src={cat}></img>
    </div>
  )
}

export default Icon_Implement
