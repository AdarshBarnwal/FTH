import React from "react";
import "./AboutUs.css";
import aboutImg from "../../assets/niti logo.png"; // Replace with actual image path

function AboutUs() {
  return (
    <section className="about-section">
      <div className="about-container">
        {/* Image Section */}
        <div className="about-image">
          <img src={aboutImg} alt="About NITI Frontier Tech Hub" />
        </div>

        {/* Text Section */}
        <div className="about-text">
          <h2><span className="highlight">NITI Frontier Tech Hub</span></h2>
          <p>
            The NITI Frontier Tech Hub is committed to shaping India’s path towards a
            <strong> Viksit Bharat by 2047</strong>. We partner with experts, government, and industry to
            leverage <strong>frontier technologies</strong> for economic growth, societal development, and
            inclusive prosperity.
          </p>
          <p>
            Our mission is to <strong>empower Indians</strong>, transform industries, enhance governance,
            and position India as a global leader in human-centric technology. Through innovation,
            collaboration, and strategic foresight, we aim to create impactful change for a
            sustainable and inclusive future.
          </p>

          <div className="about-highlights">
            <div className="highlight-card">
              <h3>🚀 Vision 2047</h3>
              <p>
                Propel India towards a US$30 trillion economy with inclusive and sustainable growth.
              </p>
            </div>
            <div className="highlight-card">
              <h3>🌏 Global Leadership</h3>
              <p>
                Champion human-centric, planet-friendly technology worldwide.
              </p>
            </div>
            <div className="highlight-card">
              <h3>🤝 Partnerships</h3>
              <p>
                Collaborate with states, government, and global leaders to scale innovation.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutUs;
