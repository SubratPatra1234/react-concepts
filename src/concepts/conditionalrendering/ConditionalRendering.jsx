import React from 'react'

const ConditionalRendering = () => {
  //! what is conditional rendering
  // it helps to render a component or element based on a condition
  let value =true

  if(value){
    return (
      <div>
        <h1>hello</h1>
      </div>
    )
  }
  else{
    return(
       <div>
      <h1>bye</h1>
    </div>
    )
  }
  return (
    <div>
      ready to learn
    </div>
  )
}

export default ConditionalRendering
