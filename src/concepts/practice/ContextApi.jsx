import React from 'react'
import { createContext } from 'react'
import Car1 from './Car1'
export const GlobalContext = createContext()
const ContextApi = () => {
  const data = {
    name: "sundari",
    message : "i love you"
  }
  return (
    <GlobalContext.Provider value={data}>
      <Car1/>
    </GlobalContext.Provider>
  )
}

export default ContextApi
