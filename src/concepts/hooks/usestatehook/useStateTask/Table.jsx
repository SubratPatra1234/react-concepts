import React from 'react'
import { ImGift } from 'react-icons/im'
import { MdDelete } from 'react-icons/md'

const Table = ({data,deleteUser}) => {
  return (
    <div>
        <table border={1} cellPadding={30} cellSpacing={0} width={"100%"} style={{textAlign:"center"}}>
      <thead>
        <tr>
          <th>ID</th>
          <th>usename</th>
          <th>image</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
       {
        data.map((ele)=>{
          return(
            <tr>
              <td>{ele.id}</td>
              <td>{ele.login}</td>
              <td><img src={ele.avatar_url} alt="" width={100}/></td>
              <td><MdDelete size={100} onClick={()=>deleteUser(ele.id)}/></td>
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
