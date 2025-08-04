import CoursesSection from "./Courses";
import VideoGallery from "./VideoGallery";
import "./Welcome.css";
import Background from "../../../public/videos/background.mp4"
import AboutUs from "./AboutUs";

function WelcomeSection() {
  return (
    <>
      <div className="welcome-section">
        {/* Background Video */}
        <video autoPlay muted loop playsInline className="video-background">
          <source src={Background} type="video/mp4" />
          Your browser does not support the video tag.
        </video>

      <div className="welcome-overlay">
        <h1 className="tagline">
          THE ONLY WAY TO PREDICT THE FUTURE IS TO CREATE IT
        </h1>

        <div className="button-group">
          <button className="primary-btn">Explore Workstreams</button>
          <button className="secondary-btn">Read Insights</button>
        </div>
      </div>
      </div>
      <AboutUs/>
    </>
  );
}

export default WelcomeSection;
