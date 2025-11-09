import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Registration from "./pages/Registration";
import Navbar from "./components/Navbar";

// ✅ Import your new department pages
import FirstYear from "./pages/FirstYear";
import Civil from "./pages/Civil";
import DataScience from "./pages/DataScience";
import AIML from "./pages/AIML";
import Electronics from "./pages/Electronics";
import Mechanical from "./pages/Mechanical";
import ComputerScience from "./pages/ComputerScience";
import Architecture from "./pages/Architecture";
import CampusGallery from "./components/campusGallery"; 
// import Clubs from "./pages/Clubs";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/register" element={<Registration />} />
       {/* <Route path="/clubs" element={<Clubs />} /> */}
        
        {/* ✅ Department Routes */}
        <Route path="/first" element={<FirstYear />} />
        <Route path="/civil" element={<Civil />} />
        <Route path="/ds" element={<DataScience />} />
        <Route path="/ai" element={<AIML />} />
        <Route path="/ee" element={<Electronics />} />
        <Route path="/mech" element={<Mechanical />} />
        <Route path="/cs" element={<ComputerScience />} />
        <Route path="/arch" element={<Architecture />} />
      </Routes>
    </Router>
  );
}

export default App;
