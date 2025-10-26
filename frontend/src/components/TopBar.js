import React, { useState } from "react";

const TopBar = ({ user }) => {
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    alert("Logged out!");
    window.location.href = "/login";
  };

  return (
    <div className="topbar">
      <div className="topbar-left">
        <button className="tab-btn active">Content</button>
        <button className="tab-btn">Customize</button>
      </div>

      <div className="topbar-right">
        <div className="profile-section" onClick={() => setOpen(!open)}>
          <img
            src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
            alt="profile"
            className="profile-pic"
          />
          <span className="username">{user.name}</span>
        </div>

        {open && (
          <div className="profile-popup">
            <p><strong>{user.name}</strong></p>
            <p>{user.email}</p>
            <button onClick={handleLogout}>Logout</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default TopBar;
