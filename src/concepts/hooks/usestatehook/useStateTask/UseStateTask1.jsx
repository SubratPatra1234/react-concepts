import React, { useState } from 'react'
import { IoIosHeartEmpty } from "react-icons/io";
import { GoHeartFill } from "react-icons/go";
import { FaHeartBroken } from "react-icons/fa";
const UseStateTask1 = () => {
  const[proposal,setProposal]=useState(<IoIosHeartEmpty fill='red'/>)
  const acceptProposal = () =>{
    setProposal(<GoHeartFill fill='red'/>)
  }
  const rejectProposal=()=>{
    setProposal(<FaHeartBroken fill='red'/>)
  }
  const reset=()=>{
    setProposal(<IoIosHeartEmpty fill='red'/>)
  }
  return (
    <div className='mainbox'>
      <div className="box">
        {/* {
          proposal===null?<IoIosHeartEmpty fill='red'/>:(proposal===true)?<GoHeartFill fill='red'/>:<FaHeartBroken fill='red'/>
        } */}
        {
          proposal
        }
        <div className="btn">
          <button onClick={acceptProposal}>Accept 😍</button>
          <button onClick={rejectProposal}>Reject 😒😓😭</button>
          <button onClick={reset}>Reset your mind</button>
        </div>
      </div>
    </div>
  )
}

export default UseStateTask1
