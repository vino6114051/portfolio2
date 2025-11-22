import { BrowserRouter, Routes, Route } from "react-router-dom";

import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";

import Projects from "./components/Projects";
import ProjectDetails from "./components/ProjectDetails";
import Contact from "./components/Contact";
import Navigation from "./components/Navigation";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-white">
        
        {/* Navigation always visible */}
        <Navigation />

        <Routes>
          {/* Home Page */}
          <Route
            path="/"
            element={
              <>
                <Hero />
                <About />
                <Experience />
                <Projects />
                <Contact />
              </>
            }
          />

          {/* Project Details Page — MUST MATCH your Link */}
          <Route path="/project-details" element={<ProjectDetails />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
