import React, { useState } from 'react'
import Table from './Table'
import { Atom } from 'react-loading-indicators'

const UseStateTask2 = () => {
  const[userdata,setUserdata]=useState([])
  const[loading,setLoading]=useState(false)
  const fdata = async()=>{
    setLoading(true)
    try{
      const data=await fetch("https://api.github.com/users")
      const res=await data.json()
      setTimeout(()=>{
        setUserdata(res)
        setLoading(false)
      },2000)
    }catch(error){
      console.log(error)
    }
  }

  const deleteUser=(id)=>{
    const filterUsers=userdata.filter((ele)=>ele.id !== id)
    setUserdata(filterUsers)
  }

  return (
    <div>
      <button onClick={fdata}>fetch data</button>
      {
        loading?<Atom color="#32cd32" size="medium" text="Loading......" textColor="#60c04e" />:<Table  data={userdata} deleteUser={deleteUser}/>
      }
    </div>
  )
}

export default UseStateTask2
