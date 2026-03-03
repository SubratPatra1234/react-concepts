import React, { useContext } from 'react'
import C3 from './C3'
import { GlobalContext } from './ContextApiConept'

const C2 = () => {
  const res = useContext(GlobalContext)
    console.log(res)
  return (
    <div>
      <C3/>
    </div>
  )
}

export default C2
