import React, { Fragment } from 'react'

const ListAndKeys = () => {
  let arr  = ["leela","sheela","mala","shakila","urmila"]
  return (
    <div>
      {
        arr.map((ele,index)=>{
          return(
            // <h1 key={index}>{ele}</h1>
            <Fragment key={index}>
              <h1>{ele}</h1>
            </Fragment>
          )
        })
      }
    </div>
  )
}

export default ListAndKeys
