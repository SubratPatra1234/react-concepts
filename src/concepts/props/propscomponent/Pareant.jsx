import React from 'react'
import Child from './Child'

const Pareant = () => {
  return (
    <div>
      <Child 
      name="subrat"
      age={24}
      email="subu@gmail.com"
      />
      <hr/>
      <br/>
      <Child 
      name="patra"
      age={23}
      email="patra@gmail.com"
      />
      
    </div>
  )
}

export default Pareant
