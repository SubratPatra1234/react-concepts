import React from 'react'
import C1 from './C1'

const PropsDriling = () => {

  const data = {
    name : "sundari",
    message : "i love you"
  }
  return (
    <div>
      <C1 data={data}/>
    </div>
  )
}

export default PropsDriling
