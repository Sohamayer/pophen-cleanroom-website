import { Routes, Route } from "react-router-dom";
import Header from "./components/Header/Header.jsx";
import Footer from "./components/Footer/Footer.jsx";
import Home from "./pages/Home/Home.jsx";
import About from "./pages/About/About.jsx";
import Contact from "./pages/Contact/Contact.jsx";
import CleanroomWalls from "./pages/CleanroomWalls/CleanroomWalls.jsx";
import Ceilings from "./pages/Ceilings/Ceilings.jsx";
import Doors from "./pages/Doors/Doors.jsx";
import CleanroomWindows from "./pages/CleanroomWindows/CleanroomWindows.jsx";
import MobileCleanAirUnit from "./pages/MobileCleanAirUnit/MobileCleanAirUnit.jsx";
import Activities from "./pages/Activities/Activities.jsx";

function App() {
  return (
    <>
      <Header />
 
      <main className="main-content">
        <Routes> 
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />  
          <Route path="/cleanroomwalls" element={<CleanroomWalls />} />
          <Route path="/ceilings" element={<Ceilings />} />
          <Route path="/doors" element={<Doors />} />
          <Route path="/CleanroomWindows" element={<CleanroomWindows />} />
          <Route path="/mobilecleanairunit" element={<MobileCleanAirUnit />} /> 
          <Route path="/activities" element={<Activities />} /> 
        </Routes>
      </main>

      <Footer />
    </>
  );
}

export default App;