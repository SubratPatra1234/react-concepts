import React, { useContext } from 'react'
import { GlobalContext } from './ContextApiConept'
import C4 from './C4'

const A1 = () => {
  const res = useContext(GlobalContext)
  console.log(res)
  return (
    <div>
      
    </div>
  )
}

export default A1
