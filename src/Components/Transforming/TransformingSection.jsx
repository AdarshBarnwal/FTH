import React from "react";
import "./TransformingSection.css";
import {
  FaBrain,
  FaLeaf,
  FaHeartbeat,
  FaSeedling,
  FaIndustry,
  FaStethoscope
} from "react-icons/fa";
import Navbar from "../Navbar/Navbar";
import Footer from "../Home/Footer";

// JSON-like data stored in a const
const sectionData = {
  title: "Transforming the Future",
  sections: [
    {
      title: "Pioneering Solutions",
      items: [
        { icon: "FaBrain", label: "AI-Powered Policy Decisions" },
        { icon: "FaLeaf", label: "Sustainable Energy Innovations" },
        { icon: "FaHeartbeat", label: "Digital Healthcare Systems" }
      ]
    },
    {
      title: "Transforming Industries",
      items: [
        { icon: "FaSeedling", label: "Agriculture" },
        { icon: "FaIndustry", label: "Manufacturing" },
        { icon: "FaStethoscope", label: "Healthcare" }
      ]
    },
    {
      title: "Current Breakthroughs",
      breakthroughs: [
        { name: "AI for Crop Prediction", status: "ongoing" },
        { name: "Green Hydrogen Initiative", status: "completed" },
        { name: "Remote Patient Monitoring", status: "pilot" }
      ]
    }
  ]
};

// Map icon strings to actual React Icons
const iconMap = {
  FaBrain: <FaBrain />,
  FaLeaf: <FaLeaf />,
  FaHeartbeat: <FaHeartbeat />,
  FaSeedling: <FaSeedling />,
  FaIndustry: <FaIndustry />,
  FaStethoscope: <FaStethoscope />
};

const TransformingSection = () => {
  return (
    <>
    <Navbar/>
        <section className="transforming-section">
      <div className="container">

        {/* Main Title */}
        <h2 className="section-title">{sectionData.title}</h2>

        {sectionData.sections.map((section, index) => (
          <div key={index} className="section-block">
            <h3 className="block-title">{section.title}</h3>

            {/* Card Items */}
            {section.items && (
              <div className="cards-grid">
                {section.items.map((item, idx) => (
                  <div key={idx} className="card">
                    <div className="card-icon">{iconMap[item.icon]}</div>
                    <p>{item.label}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Breakthrough List */}
            {section.breakthroughs && (
              <ul className="breakthrough-list">
                {section.breakthroughs.map((b, idx) => (
                  <li key={idx}>
                    {b.name}
                    <span className={`status ${b.status}`}>{b.status}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}

      </div>
    </section>
    <Footer/>
    </>
  );
};

export default TransformingSection;
