import React, { useContext, useState } from 'react'
import "./Navbar.css"
import {assets} from "../../assets/assets.js"
import { Link, useNavigate } from 'react-router-dom'
import { StoreContext } from '../Context/StoreContext.jsx'

function Navbar({setShowLogin}) {

const [menu, setMenu]= useState("home")
const {getTotalCartAmount,token,setToken} = useContext(StoreContext)
  const [showDropdown, setShowDropdown] = useState(false);

 const toggleDropdown = () => {
    setShowDropdown((prev) => !prev);
  };

 const navigate = useNavigate();

 const logout = () => {
    localStorage.removeItem("token");
    setToken("");
    navigate("/");
  };
  return (
    <div className='navbar'>
     <Link to="/"><img src={assets.logo} alt="" /></Link>
      <ul className='navbar-menu'>
        <Link to="/"  onClick={() => setMenu("home")} className={menu=="home"?"active":""}>Home</Link>
        <a href='#menu'  onClick={() => setMenu("menu")} className={menu=="menu"?"active":""}>Menu</a>
        <a href='#app-download'  onClick={() => setMenu("mobile-app")} className={menu=="mobile-app"?"active":""}>Mobile-App</a>
        <a href='#footer'  onClick={() => setMenu("contact-us")} className={menu=="contact-us"?"active":""}>Contact Us</a>
      </ul>
      <div className="navbar-right">
        <img src={assets.search_icon} alt="" />
        <div className='navbar-search-icon'>
         <Link to={"/cart"}><img src={assets.basket_icon} alt="" /></Link>
          <div className={getTotalCartAmount()===0?"":"dot"}></div>
        </div>
         {!token ? (
          <button
            onClick={() => setShowLogin(true)}
            className="Navbar-btn "
          >
            Sign in
          </button>
        ) : (
          <div className="navbar-profile">
            {/* ✅ Click event to toggle dropdown */}
            <img src={assets.profile_icon} alt="" onClick={toggleDropdown} />

            {/* ✅ Dropdown shows only when state is true */}
            {showDropdown && (
              <ul className="nav-profile-dropdown">
                
                <hr />
                <li onClick={logout}>
                  <img src={assets.bag_icon} alt="" />
                  <p>Logout</p>
                </li>
              </ul>
            )}
            </div>
        )}
      </div>
    </div>
  )
}

export default Navbar

