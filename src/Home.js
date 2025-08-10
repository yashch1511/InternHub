import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css';

function Home() {
  const navigate = useNavigate();
  

  const handleRoleSelection = (role) => {
    navigate(`/${role}`);
  };

  return (
    <div className="home-background">
      <div className="home-container">
        <img src="/images/logo.png" alt="InternHub Logo" className="logo" />
        <h1 className="glow-text">Welcome to InternHub</h1>
        <p className="tagline">Bridging the gap between talent and opportunity</p>
        <p className="description">
          InternHub is your one-stop platform for finding the best internships and recruiting top talent.
        </p>

        <div className="button-container">
          <button className="role-btn candidate" onClick={() => handleRoleSelection('candidate')}>
            I am a Candidate
          </button>
          <button className="role-btn recruiter" onClick={() => handleRoleSelection('recruiter')}>
            I am a Recruiter
          </button>
        </div>
      </div>
    </div>
  );
}

export default Home;