// Projects.jsx

import React from "react";
import "./Projects.css";

const projectData = [
    {
        title: "WishFood - Food Delivery Website",
        technologies: [
            "MongoDB",
            "ExpressJS",
            "ReactJS",
            "NodeJS",
            "JWT",
            "Cloudinary",
            "Stripe",
        ],
        description:
            "WishFood is a MERN stack-based food ordering platform that allows users to browse menus, place orders, and make secure online payments. It includes features like user authentication, restaurant listings, cart management, and real-time order tracking for a smooth user experience. ",
    },

    {
        title: "HABS - LinkedIn Clone",
        technologies: [
            "MongoDB",
            "ExpressJS",
            "ReactJS",
            "NodeJS",
        ],
        description:
            "A professional networking platform where users can create profiles, post updates, like/comment on posts, and connect with other users.A website built using MERN stack that allows users to create profiles, connect with others, and share posts. It provides features such as authentication, profile management, experience updates, and a dynamic feed for professional networking interactions. ",
    },

    {
        title: "Portfolio & Resume Builder",
        technologies: [
            "HTML",
            "CSS",
            "JavaScript",
        ],
        description:
            "A dynamic portfolio and resume builder allowing users to create customized resumes and portfolios using templates and downloadable PDF support.The data is taken from users through forms and dynamically filled into the empty resume and portfolio choosen templates.",
    },

];

const Projects = () => {
    return (
        <section className="projects-section">
            <h1 className="projects-heading">Projects</h1>

            <div className="projects-container">
                {projectData.map((project, index) => (
                    <div className="project-card" key={index}>
                        <h2>{project.title}</h2>

                        <div className="tech-stack">
                            {project.technologies.map((tech, i) => (
                                <span className="tech-item" key={i}>
                                    {tech}
                                </span>
                            ))}
                        </div>

                        <p>{project.description}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Projects;