import EventSection from "./Events/Event";
import Footer from "./Home/Footer";
import WelcomeSection from "./Home/Welcome";
import Navbar from "./Navbar/Navbar";
import Team from "./Team/Team";

function Home() {
  return (
    <>
      <Navbar/>
      <WelcomeSection/>
      <EventSection/>
      <Team/>
      <Footer/>
    </>
  );
}
export default Home;
