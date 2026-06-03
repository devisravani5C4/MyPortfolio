import React from "react";
import "./Certifications.css";

import gfgLogo from "../assets/gfg.png";
import udemyLogo from "../assets/udemy.png";
import edxLogo from "../assets/edx.png";
import nptelLogo from "../assets/nptel.png";
import infosysLogo from "../assets/infosys.png";
import ciscoLogo from "../assets/cisco.png";

const certificationData = [
    {
        platform: "Geeks for Geeks",
        logo: gfgLogo,
        certifications: [
            "Full Stack Web Development - Skill Up",
        ],
    },
    {
        platform: "Udemy",
        logo: udemyLogo,
        certifications: [
            "Full-Stack Web Development Bootcamp",
        ],
    },
    {
        platform: "edX",
        logo: edxLogo,
        certifications: [
            "CSXOOO1: Computer Science 101",
            "CS50's Introduction to Computer Science",
        ],
    },
    {
        platform: "NPTEL",
        logo: nptelLogo,
        certifications: [
            "Introduction to Programming in C",
            "Programming in Java",
            "Programming, Data Structures and Algorithms using Python",
        ],
    },
    {
        platform: "Infosys Springboard",
        logo: infosysLogo,
        certifications: [
            "Basics of Python",
            "Programming Fundamentals using Python Part 1",
            "Programming Fundamentals using Python Part 2",
            "Python Foundation Certification",
            "Virtual Internship 7.0 Artificial Intelligence Track (16 courses)",
        ],
    },
    {
        platform: "CISCO",
        logo: ciscoLogo,
        certifications: [
            "Introduction to Cybersecurity",
            "Data Analytics Essential",
            "Introduction to Data Science",
            "Introduction to Modern AI",
        ],
    },
];

const Certifications = () => {
    return (
        <section className="certifications-section">
            <h1 className="certifications-heading">
                Certifications
            </h1>

            <div className="certifications-container">
                {certificationData.map((item, index) => (
                    <div className="certification-card" key={index}>

                        {/* Logo + Platform Name */}
                        <div className="platform-header">
                            <div className="logo-box">
                                <img
                                    src={item.logo}
                                    alt={item.platform}
                                    className="platform-logo"
                                />
                            </div>

                            <h2>{item.platform}</h2>
                        </div>

                        <div className="certificate-list">
                            {item.certifications.map((cert, i) => (
                                <span className="certificate-item" key={i}>
                                    {cert}
                                </span>
                            ))}
                        </div>

                    </div>
                ))}
            </div>
        </section>
    );
};

export default Certifications;