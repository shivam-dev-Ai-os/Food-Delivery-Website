// import React, { useContext, useState } from "react";
// import "./Loginpopup.css";
// import { assets } from "../../assets/assets.js";
// import React, { useContext, useState } from "react";

// import { StoreContext } from "../Context/StoreContext.jsx";

// function Loginpopup({ setShowLogin }) {
//   const [currState, setCurrState] = useState("Login");
//   const {url,token}= useContext(StoreContext)()

  
//    const [data, setData] = useState({
//     name: "",
//     email: "",
//     password: "",
//   });

//    const onLogin = async (e) => {
//     e.preventDefault();
//     let newUrl = url;
//     if (currState === "Login") {
//       newUrl += "/api/user/login";
//     } else {
//       newUrl += "/api/user/register";
//     }
//   }
//    const onChangeHandler = (e) => {
//     const name = e.target.name;
//     const value = e.target.value;
//     setData((data) => ({ ...data, [name]: value }));
//   };

//   return (
//     <div className="login-popup">
//       <form className="login-popup-container" action="">
//         <div className="login-popup-tittle">
//           <h2>{currState}</h2>
//           <img
//             onClick={() => setShowLogin(false)}
//             src={assets.cross_icon}
//             alt=""
//           />
//         </div>
//         <div className="login-popup-inputs">
//           {currState === "Login" ? (
//             <></>
//           ) : (
//             <input  onChange={onChangeHandler} value={data.name} type="text" placeholder="enter your name" required />
//           )}
//           <input onChange={onChangeHandler}   value={data.email} type="email" placeholder="enter email" required />
//           <input   onChange={onChangeHandler} value={data.password} type="password" placeholder="Enter Password" required />
//         </div>
//         <button>{currState === "Sign Up" ? "create account" : "Login"}</button>
//         <div className="login-popup-condition">
//           <input type="checkbox" required />
//           <p>By Continuing, i agree to the terms of use & privacy policy</p>
//         </div>
//         {currState==="Login"? <p>Create a new account?<span onClick={()=>setCurrState("Sign Up")}>Click Here </span> </p>: <p>Already Have an account?<span onClick={()=>setCurrState("Login")}>Click here</span></p>}
//       </form>
//     </div>
//   );
// }

// export default Loginpopup;

import React, { useContext, useState } from "react";
import "./Loginpopup.css";
import { assets } from "../../assets/assets.js";
import { StoreContext } from "../Context/StoreContext.jsx"; 
import axios from "axios"

function Loginpopup({ setShowLogin }) {
  const [currState, setCurrState] = useState("Login");
  const { url, setToken } = useContext(StoreContext);

  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const onLogin = async (e) => {
    e.preventDefault();
    let newUrl = url;
    if (currState === "Login") {
      newUrl += "/api/user/login";
    } else {
      newUrl += "/api/user/register";
    }
   const response = await axios.post(newUrl, data);
    if (response.data.success) {
      setToken(response.data.token);
      localStorage.setItem("token", response.data.token);
      setShowLogin(false);
    } else {
      alert(response.data.message);
    }

  };

  const onChangeHandler = (e) => {
    const { name, value } = e.target;
    setData((prevData) => ({ ...prevData, [name]: value }));
  };

  return (
    <div className="login-popup">
      <form className="login-popup-container" onSubmit={onLogin}>
        <div className="login-popup-tittle">
          <h2>{currState}</h2>
          <img
            onClick={() => setShowLogin(false)}
            src={assets.cross_icon}
            alt="close"
          />
        </div>
        <div className="login-popup-inputs">
          {currState !== "Login" && (
            <input
              name="name"
              onChange={onChangeHandler}
              value={data.name}
              type="text"
              placeholder="Enter your name"
              required
            />
          )}
          <input
            name="email"
            onChange={onChangeHandler}
            value={data.email}
            type="email"
            placeholder="Enter email"
            required
          />
          <input
            name="password"
            onChange={onChangeHandler}
            value={data.password}
            type="password"
            placeholder="Enter Password"
            required
          />
        </div>
        <button type="submit">
          {currState === "Sign Up" ? "Create Account" : "Login"}
        </button>
        <div className="login-popup-condition">
          <input type="checkbox" required />
          <p>By continuing, I agree to the terms of use & privacy policy</p>
        </div>
        {currState === "Login" ? (
          <p>
            Create a new account?
            <span onClick={() => setCurrState("Sign Up")}> Click Here</span>
          </p>
        ) : (
          <p>
            Already have an account?
            <span onClick={() => setCurrState("Login")}> Click Here</span>
          </p>
        )}
      </form>
    </div>
  );
}

export default Loginpopup;
