import React from 'react'

const JsxExpression = () => {
  //! jsx expression is used to acess the jsx variable or function inside the jsx | html
  // syntax ----> {}

  //! note :- inside the jsx expression is not possible to decalre a variable but initialization is possible

  //! if a function is returning a jsx elements then only we calls as a component, if it is not returning any jsx element then it is a js function.

  //!? how to use js function || how to call js function
  // react use synthetic events

  // inside the jsx expression if we want to use conditional statement then we need to use ternary operator. if i want to use loop then map method use 

  let demo = () =>{
    console.log("demo function")
  }
  demo()

  let is_active=true
  if(is_active===true){
    console.log("true block")
  }
  else{
    console.log("false block")
  }
  
  let username = "subrat"

  let arr=["leela","sheela","mala","bala"]
  return (
    <div>
      <h1>{username}</h1>
      {username = "sundari"}
      <br/>
      {username}
      <br/>
      <button onClick={demo}>click</button>

      {
        is_active ? <h1>i am safe</h1> : <h1>i am dead</h1>
      }

      <hr/>

      {
        arr.map((ele)=>{
          return <h1>{ele}</h1>
        })
      }
    </div>
  )
}  

export default JsxExpression
