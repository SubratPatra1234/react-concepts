import React from 'react'

const TailwindCssconcept = () => {
  const arr = [1,2,3,4,5,6,7,8,9,10]
  return (
    <div className='w-screen h-screen bg-amber-100 flex flex-wrap'>
      {/* <h1 className='bg-[green] text-[red] text-[50px] font-extrabold underline'>TailwindCssconcept</h1> */}
        {
          arr.map((ele,index)=>{
            return <div className='w-[300px] h-[300px] bg-[#8f9b8f] border-2 border-[gray] rounded-[50%]'></div>
          })
        } 
    </div>
  )
}

export default TailwindCssconcept
