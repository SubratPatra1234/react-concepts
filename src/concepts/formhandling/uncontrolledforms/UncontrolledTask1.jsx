import React from "react";
import { useRef } from "react";
import { FaRegUser } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { ImFacebook2 } from "react-icons/im";
import { TbLockPassword } from "react-icons/tb";
import { toast } from "react-toastify";

const UncontrolledTask1 = () => {
  const usernameRef = useRef(null)
  const passwordRef = useRef(null)

  const handelForm = (e) => {
    e.preventDefault()
    const username = usernameRef.current.value
    const password = passwordRef.current.value

    console.log(username)
    console.log(password)
    if(!username || !password){
      toast("All fields are required",{position:"top-center"})
      return
    }

    const data = {
      username,
      password
    }
    localStorage.setItem("details",JSON.stringify(data))
    toast("login successfully",{position:"top-center"})
    usernameRef.current.value=""
    passwordRef.current.value=""
  }
  return (
    <div className="container">
      <div className="main">
        <div className="box1">
          <form onSubmit={handelForm}>
            <div className="section1">
              <h1>Login</h1>
              <p>How to get started lorem ipsum dolor at?</p>
              <div className="iconbox">
                <FaRegUser className="icon" />
                <input type="text" placeholder="Username" ref={usernameRef} />
              </div>
              <div className="iconbox">
                <TbLockPassword className="icon" />
                <input type="password" placeholder="Password" ref={passwordRef}/>
              </div>
            </div>
            <div className="section2">
              <button style={{backgroundColor:"blueviolet"}}>Login Here</button>
              <p>
                <span>Login</span> with others
              </p>
              <button type="button" className="google">
                <FcGoogle className="gicon" />
                Sign with Google
              </button>
              <button type="button" className="facebook">
                <ImFacebook2 className="ficon" />
                Sign with Facebook
              </button>
            </div>
          </form>
        </div>
        <div className="box2">
          <img
            src="https://cdn.pixabay.com/photo/2017/05/30/03/17/applications-2355608_1280.png"
            alt=""
          />
        </div>
      </div>
    </div>
  );
};

export default UncontrolledTask1;
