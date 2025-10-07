import React from "react";
import "../../css/topNav.css";

const TopNavSuperAdmin = ({ onToggle }) => {
  return (
    <div className="topnav">
      {/* Left section */}
      <div className="topnav-left">
        <button onClick={onToggle} className="menu-btn">☰</button>

      </div>
      <span className="title">Admin Panel</span>
      {/* Right section - Profile */}
      <div className="topnav-right">
        <div className="profile-menu">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSBKg5Ng2FilnE2VWNtv3LC5-Kf1O6E8Vmicg&s"
            alt="Profile"
            className="profile-avatar"
          />
          <div className="dropdown">
            <ul>
              <li>My Profile</li>
              <li>Settings</li>
              <li>Logout</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopNavSuperAdmin;
