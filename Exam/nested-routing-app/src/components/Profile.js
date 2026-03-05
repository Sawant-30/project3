import React from 'react';
import { Link, Outlet } from 'react-router-dom';

function Profile() {
  return (
    <div className="card">
      <h2>Profile</h2>

      <div className="sub-nav">
        <Link to="personal">Personal Info</Link>
        <Link to="academic">Academic Info</Link>
      </div>

     
      <Outlet />
    </div>
  );
}

export default Profile;
