import React from 'react'
import Card from './Card'

const DefaultPropsConcept = () => {

  let data = [
    {
      username : "sundari",
      age : 23
    },
    {
      age : 24
    },
    {
      username : "sheela"
    }
  ]
  return (
    <div>
      {
        data.map((ele)=>{
          return(
            <Card user={ele}/>
          )
        })
      }
    </div>
  )
}

export default DefaultPropsConcept
