import React, { useContext } from 'react'
import { GlobalContext } from '../contextApi/ContextApiConept'

const Car4 = () => {
  const res = useContext(GlobalContext)
  console.log(res)
  return (
    <div>
      
    </div>
  )
}

export default Car4
