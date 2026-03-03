import React from 'react'
import "./table.css"
const Table = ({data,deleteUser}) => {
  return (
    <div>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Product Name</th>
            <th>Product Image</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {
            data.map((ele,index)=>{

              return(
                <tr key={index}>
                  <td>{ele.id}</td>
                  <td>{ele.title}</td>
                  <td><img src={ele.image} alt="" width={100}/></td>
                  <td><button onClick={()=>deleteUser(ele.id)}>delete</button></td>
                </tr>
              )
            })
          }
        </tbody>
      </table>
    </div>
  )
}

export default Table
