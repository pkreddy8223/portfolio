import { Routes, Route } from "react-router-dom";
import Home from "./pages/home.tsx";
import About from "./pages/about.tsx";
import NavBar from "./components/NavBar";
import ProfileCard from "./components/ProfileCard";
import Faq from "./components/faq.tsx";
import Contact from "./pages/contact.tsx";
import Skills from "./pages/skills.tsx";
import Projects from "./pages/projects.tsx";
import "./App.css";

function App() {
  return (
    <>
      <NavBar />
      <div className="app-main-container flex flex-col m-auto sm:w-full sm:items-start sm:flex-row h-1000 sm:justify-center p-4">
        <div className="profile-card-container sm:sticky sm:top-6">
          <ProfileCard />
        </div>
        <div className="app-content-container sm:w-200">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/skills" element={<Skills />} />
            <Route path="/projects" element={<Projects />} />
          </Routes>
          <Faq />
        </div>
      </div>
    </>
  );
}

export default App;
