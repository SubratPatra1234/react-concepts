import React, { useState } from 'react'
import Table from './Table'



const UseEffectTask1 = () => {
  const [products,setProducts]=useState([])

  const fdata= async () => {
    try {
      const response = await fetch("https://fakestoreapi.com/products")
      const data=await response.json()
      setProducts(data)
    } catch (error) {
      toast.error("unable to load")
    }
  }
  const deleteUser=(id)=>{
    const filterUsers=userdata.filter((ele)=>ele.id != id)
    setProducts(filterUsers)
  }

   
  return (
    <div>
      <Table data={products} deleteUser={deleteUser}/>
    </div>
  )
}

export default UseEffectTask1
