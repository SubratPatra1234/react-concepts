import React from 'react'

const Card = ({user:{username="user",age=18}}) => {
  return (
    <div>
      <h1>{username}</h1>
      <h2>{age}</h2>
    </div>
  )
}

export default Card
