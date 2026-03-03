import React, { useRef } from "react";
import { toast } from "react-toastify";

const UncontrolledFormHandeling = () => {
  const usernameRef = useRef(null);
  const passwordRef = useRef(null)
  // const maleRef = useRef(null);
  // const femaleRef = useRef(null);
  // const othersRef = useRef(null);
  const handelForm = (e) => {
    e.preventDefault();
    const username = usernameRef.current.value;
    const password = passwordRef.current.value
    if (!username) {
      toast("username are required", { position: "top-center" });
      return;
    }
    if(!password){
      toast("password are required",{position:"top-center"})
      return
    }
    const data = {
      username,
      password
    }
    localStorage.setItem("details",JSON.stringify(data))
    toast.success("Register successfull",{position:"top-center"})
    usernameRef.current.value=""
    passwordRef.current.value=""
  };
  return (
    <>
      <form onSubmit={handelForm}>
        <input type="text" placeholder="enter your name" ref={usernameRef} />
        <br />
        <br/>
        <input type="password" placeholder="enter password" ref={passwordRef}/>
        {/* <label htmlFor="male">
          <input
            type="radio"
            value="male"
            id="male"
            name="gender"
            ref={maleRef}
          />
          Male
        </label>
        <label htmlFor="female">
          <input
            type="radio"
            value="female"
            id="female"
            name="gender"
            ref={femaleRef}
          />
          Female
        </label>
        <label htmlFor="others">
          <input
            type="radio"
            value="male"
            id="others"
            name="others"
            ref={othersRef}
          />
          Others
        </label> */}
        <br/>
        <br/>
        <button>Submit</button>
      </form>
    </>
  );
};

export default UncontrolledFormHandeling;
