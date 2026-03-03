import React from 'react'
import Bike from './Bike'
import PetrolPump from './PetrolPump'

const HOC = () => {
  return (
    <div>
      
      <Bike name="splendor plus"/>
      <PetrolPump>
        <Bike name="RX100"/>
      </PetrolPump>
      <Bike name="pulsure"/>
      <PetrolPump>
        <Bike name="Xtreme"/>
      </PetrolPump>
    
    </div>
  )
}

export default HOC
