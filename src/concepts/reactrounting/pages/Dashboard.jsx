import React from 'react'
import Iconpage from './Iconpage'
import Mainsection from './Mainsection'
import FollowSection from './FollowSection'

const Dashboard = () => {
  return (
    <div className='w-full h-screen  flex'>
      <Iconpage/>
      <Mainsection/>
      <FollowSection/>
    </div>
  )
}

export default Dashboard
