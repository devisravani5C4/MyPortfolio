// Home.jsx
import React from "react";
import "./Home.css";
import profile_pic from '../assets/profile_pic.jpeg';

const Home = () => {
  return (
    <section className="home-container">
      
      {/* Left Side - Profile Image */}
      <div className="home-image">
        <img
          src={profile_pic}
          alt="profile"
        />
      </div>

      {/* Right Side - Content */}
      <div className="home-content">
        <h1>
          Hi, I'm <span>Mattupalli Devi Sravani</span>
        </h1>


        <p>
          Passionate MERN Stack Developer focused on building responsive,
          user-friendly, and modern web applications. Experienced in developing dynamic and user
friendly web applications through academic projects and internships. Eager to apply 
problem-solving skills and learn continuously in a professional development environment. 
        </p>

      </div>

    </section>
  );
};

export default Home;