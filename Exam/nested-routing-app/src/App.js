import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Home from './components/Home';
import Profile from './components/Profile';
import PersonalInfo from './components/PersonalInfo';
import AcademicInfo from './components/AcademicInfo';
import './App.css';

function App() {
  const studentName = "John Doe"; 

  return (
    <div className="app-container">
      <div className="header">
        <h1>Student Profile Portal</h1>
      </div>

      {}
      <div className="top-bar">
        <div className="navbar">
          <Link to="/">Home</Link>
          <Link to="/profile">Profile</Link>
        </div>

        <div className="user-info">
          <span className="profile-icon">👤</span>
          <span className="welcome-text">Hi, {studentName}</span>
        </div>
      </div>

      {/* Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/profile" element={<Profile />}>
          <Route path="personal" element={<PersonalInfo />} />
          <Route path="academic" element={<AcademicInfo />} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;
