import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Internships from "./components/Internships";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Certifications from "./components/Certifications";
import "./App.css";

function App() {

  return (
    <div>
      <Navbar />

      <Routes className='mid'>
        <Route path="/" element={<Home />} />
        <Route path="/internships" element={<Internships/>} />
        <Route path="/certifications" element={<Certifications />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
     
      <Footer />

    </div>
  );
}

export default App;