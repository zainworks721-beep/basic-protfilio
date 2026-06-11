import Navbar from "./Component/Navbar.js";
import Home from "./Component/Home.js";
import Skill from "./Component/Skill.js";
import Contact from "./Component/Contact.js";
import { HashRouter , Routes, Route } from 'react-router-dom';

function App() {
  return (
    <HashRouter >

      <Navbar />

      <Routes>
        <Route path="/home" element={<Home />} />
      </Routes>

      <Routes>
        <Route path="/skill" element={<Skill/>} />
      </Routes>

      
      <Routes>
        <Route path="/contact" element={<Contact/>} />
      </Routes>

    </HashRouter>
  );
}

export default App;