import React from "react";
import { Link } from "react-router-dom";
import "../index.css";
import logo from '../assets/logo.png';

const Home = () => {
  return (
    <div className="hero-section">
      {/* <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}> */}
      <img src={logo} alt="logo" style={{ height: "120px", width: "auto" }} />
      {/* <Link to="/" className="logo" style={{ fontSize: '2rem' }}>கருத்து பகிர்வு மையம்</Link> */}
      {/* </div> */}
      <h1 className="hero-title">உங்கள் கருத்துகளை எங்களுடன் பகிருங்கள்</h1>
      <p className="hero-description">
        உங்கள் கருத்துக்கள் எங்களுக்கு மிகவும் முக்கியமானவை. எங்கள் சேவைகளை
        மேம்படுத்த உங்கள் மதிப்புமிக்க கருத்துக்களைப் பகிர்ந்து கொள்ளவும்.
      </p>
      <Link to="/feedback" className="btn-primary">
        கருத்து வழங்கவும்
      </Link>
    </div>
  );
};

export default Home;
