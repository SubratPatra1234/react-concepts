import React from 'react'

const StatusBar = () => {
  const dat = [
    {
      image : "https://cdn.pixabay.com/photo/2016/12/10/16/36/girl-1897622_1280.jpg",
      name : "sundari_sahoo"
    },
     {
      image : "https://media.istockphoto.com/id/1369199360/photo/portrait-of-a-handsome-young-businessman-working-in-office.jpg?s=2048x2048&w=is&k=20&c=R_Neuu8r9szb2yH56Ck9q9Tfd3kLFWClJGp_riHSKEE=",
      name : "subrat_patra"
    },
     {
      image : "https://media.istockphoto.com/id/1386479313/photo/happy-millennial-afro-american-business-woman-posing-isolated-on-white.jpg?s=2048x2048&w=is&k=20&c=JecbHiBxM7ZzAADbPkqJuvNoCs3uO2VrK2LmrSpm3Ek=",
      name : "mala_nayak"
    },
      {
      image : "https://media.istockphoto.com/id/1314904480/photo/young-indian-dreamy-thoughtful-student-looking-away-working-on-laptop-in-office-coworking.jpg?s=612x612&w=0&k=20&c=UHQ_z9PL82gDDnSOqnqrxboy-Qc93SFTAW2wD_BbhIE=",
      name : "shakil_parida"
    },
    {
      image : "https://media.istockphoto.com/id/2206670537/photo/rural-indian-farmer-turban-carrying-a-hoe-on-shoulder-and-using-smartphone-in-agriculture.jpg?s=2048x2048&w=is&k=20&c=Kxe6dSLIZBJ_-Ap1JO1rk1OagPkgrIk-l3ZGnnn-HFY=",
      name : "bhima_parida"
    }

  ]
  return (
    <div className='w-full h-[20%]  flex items-center justify-evenly'>
      {
        dat.map((ele)=>{
          return (
            <div className='w-[110px] h-[110px] border-2 border-[pink] rounded-full flex items-center justify-center flex flex-col'>
        <div className='w-[100px] h-[100px]  rounded-full '>
            <img src={ele.image} alt="" className='w-full h-full object-cover rounded-full'/>
          <h2>{ele.name}</h2>
        </div>
      </div>
          )
        })
      }
    </div>
  )
}

export default StatusBar
