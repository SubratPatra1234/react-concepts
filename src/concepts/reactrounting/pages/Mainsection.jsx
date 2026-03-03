import React from 'react'
import StatusBar from './StatusBar'

const Mainsection = () => {
  return (
    <div className='w-[45%] h-full '>
      <StatusBar/>
      <div className='w-full h-[80%]  flex  justify-center '>
        <div className='w-[500px] h-[400px]  mt-[50px]'>
          <div className='flex items-center justify-between'>
          <div className='flex gap-2'>
            <img src="https://media.istockphoto.com/id/1369199360/photo/portrait-of-a-handsome-young-businessman-working-in-office.jpg?s=2048x2048&w=is&k=20&c=R_Neuu8r9szb2yH56Ck9q9Tfd3kLFWClJGp_riHSKEE=" alt="" className='w-[30px] h-[30px]  rounded-full'/>
            <h2>subratpatra943</h2>
          </div>
          <div className='text-3xl mb-4'>
           ...
          </div>
        </div>
        <img src="https://media.istockphoto.com/id/1369199360/photo/portrait-of-a-handsome-young-businessman-working-in-office.jpg?s=2048x2048&w=is&k=20&c=R_Neuu8r9szb2yH56Ck9q9Tfd3kLFWClJGp_riHSKEE=" alt="" />
        </div>
      </div>
    </div>
  )
}

export default Mainsection
