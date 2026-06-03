// Internships.jsx

import React from "react";
import "./Internships.css";

const internshipData = [
  {
    title: "ReactJS Development Intern",
    company: "Kodbud",
    skills: "ReactJS, JSX, CSS, JavaScript, Responsive Design",
    description:
      "Worked on building responsive and modern web interfaces using ReactJS. Developed reusable components and improved UI responsiveness for mobile and desktop devices.",
  },
  {
    title: "MERN Stack Intern",
    company: "Web Stack Academy",
    skills: "MongoDB, ExpressJS, ReactJS, NodeJS",
    description:
      "Built full-stack web applications using the MERN stack. Implemented authentication, REST APIs, and database integration with MongoDB Atlas.",
  },
  {
    title: "Frontend Developer Intern",
    company: "",
    skills: "HTML, CSS, JavaScript, Bootstrap",
    description:
      "Designed and developed user-friendly frontend interfaces with responsive layouts and interactive elements for web applications.",
  }
];

const Internships = () => {
  return (
    <section className="internships-section">
      <h1 className="internships-heading">Internships</h1>

      <div className="internships-container">
        {internshipData.map((internship, index) => (
          <div className="internship-card" key={index}>
            <h2>{internship.title}</h2>

            <h3>{internship.company}</h3>

            <p>
              <strong>Skills:</strong> {internship.skills}
            </p>

            <p className="description">{internship.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Internships;