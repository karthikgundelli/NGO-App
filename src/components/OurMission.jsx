import React from 'react';
import './style.css';

const OurMission = () => {
  return (
    <div className="mission-container">
      <div className="about-image">
        <img
          src="https://www.globalgiving.org/pfil/3419/pict_large.jpg"
          alt="Our mission"
        />
      </div>
      <div className="mission-text">
        <h1>About Us</h1>
        <p>
          Our mission is to provide a platform for individuals to connect with each other and
          share their experiences and knowledge.
        </p>
        <p>
          Our goal is to create a community that is supportive, inclusive, and empowering.
        </p>
        <button>Get Involved</button>
      </div>
    </div>
  );
};

export default OurMission;
