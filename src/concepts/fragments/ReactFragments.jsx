import React, { Fragment } from 'react'

const ReactFragments = () => {
  let arr=["sundari","leela","mala","sheela"]
  return (
    <div>
      {/* <ul>
        {
          arr.map((ele)=>{
            return(
              <>
              <li>{ele}</li>
              </>
            )
          })
        }
      </ul> */}
      <Fragment>
        <h1>hii</h1>
      </Fragment>
    </div>
    
  )
}

export default ReactFragments
