

// export default Header;
// ------------------------
import React, { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import "./Header.css";
import mit from "../../assets/mit.png";
import { MdOutlineMenu, MdOutlineNoteAlt } from "react-icons/md";
import { FaPhoneVolume, FaRegUser, FaUser, FaBars } from "react-icons/fa6";
import { RiLogoutBoxLine } from "react-icons/ri";
import Auth_Model from "../../Pages/profile/Auth_Model";

import { RiRegisteredLine } from "react-icons/ri";



const Header = () => {
  const [sticky, setSticky] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [showAuthPopup, setShowAuthPopup] = useState(false);
  const [user, setUser] = useState(null);
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    window.addEventListener("scroll", () => setSticky(window.scrollY > 50));

    const fetchUserProfile = async () => {
      const token = localStorage.getItem("token");
      if (token) {
        try {
          const response = await fetch("http://localhost:7667/api/users/profile", {
        
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
          });

          if (!response.ok) throw new Error("Failed to fetch user profile");

          const data = await response.json();
          setUser(data);
          localStorage.setItem("user", JSON.stringify(data));
          
        } catch (error) {
          console.error("Error fetching user profile:", error);
          localStorage.removeItem("user");
          localStorage.removeItem("token");
        }
      }
    };

    fetchUserProfile();

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleMenu = () => setMobileMenu(!mobileMenu);
  const handleAuthClick = () => setShowAuthPopup(true);
  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    setUser(null);
    setShowDropdown(false);
  };

  const toggleDropdown = () => setShowDropdown(!showDropdown);

  const handleClickOutside = (event) => {
    if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
      setShowDropdown(false);
    }
  };

  return (
    <nav className={`container ${sticky ? "dark-nav" : ""}`}>
      <div className="name">
        <img src={mit} alt="logo" className="logo" />
        <div className="text">
          <p className="college">MIT COLLEGE</p>
          <p className="location">Computer Science</p>
        </div>
      </div>

      <FaBars className="menu-icon" size={30} onClick={toggleMenu} />

      <ul className={`nav-links ${mobileMenu ? "mobile-active" : ""}`}>
        <li><Link to="/">Home</Link></li>
        <li>
          <div className="nav_con"><Link>About us</Link></div>
          <div className="About_box">
            <Link to="/about">About</Link>
            <Link to="/facility">Facility</Link>
            <Link to="/freecoures">Free Courses</Link>
            <Link to="/result">Result</Link>
          </div>
         
        </li>
        {user && <li><Link to="/registration">Registration</Link></li>}
        <li>
          <div className="nav_con"><Link>Events</Link></div>
          <div className="Event_box">
            <Link to="/gathering">Gathering</Link>
            <Link to="/freshar">Freshers</Link>
            <Link to="/farewell">Farewell</Link>
            <Link to="/other">Others</Link>
          </div>
        </li>
        <li>
          <div className="nav_con"><Link>Faculty</Link></div>
          <div className="Staff_box">
            <Link to="/teachingStaff">Teaching Staff</Link>
            <Link to="/nonTeachingStaff">Non-Teaching Staff</Link>
          </div>
        </li>
        <li>
          <div className="cont_act">
            <Link to="/contact"><FaPhoneVolume size={15} /> Contact us</Link>
          </div>
        </li>
       
      </ul>

      <div className="profile">
        {user ? (
          <div className="user-section" ref={dropdownRef}>
            <div className="user-name-btn" onClick={toggleDropdown}>
              <FaUser className="user-icon" />
              <span className="user-name">{user.name} {user.surname}</span>
            </div>
            {showDropdown && (
              <div className="dropdown-menu dropdown-animate">
                <Link to="/profile" className="dropdown-item"><FaRegUser size={23} /> Profile</Link>
                <Link to="/registration" className="dropdown-item"><MdOutlineNoteAlt size={23} /> Registration</Link>
               
            
              <Link to="/regiteruser" className="dropdown-item">< RiRegisteredLine size={23}/>RegisteredUsers</Link>
         
        
                <div className="line"></div>
                <Link className="dropdown-item" onClick={handleLogout}><RiLogoutBoxLine size={23} /> Logout</Link>

              </div>
            )}
          </div>
        ) : (
          <div className="auth-btn-header" onClick={handleAuthClick}>Login / Signup</div>
        )}
      </div>

      {showAuthPopup && <Auth_Model onClose={() => setShowAuthPopup(false)} setUser={setUser} />}
    </nav>
  );
};

export default Header;
