import React, { useContext } from 'react'
import { GlobalContext } from './ContextApiConept'

const C4 = () => {
  const res = useContext(GlobalContext)
  console.log(res)
  return (
    <div>
      
    </div>
  )
}

export default C4
