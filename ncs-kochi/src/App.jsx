import { BrowserRouter as Router } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import PrincipalMessage from "./components/PrincipalMessage";
import Vision from "./components/Vision";
import Mission from "./components/Mission";
import Events from "./components/Events";
import AltSection from "./components/AltSection";
import Carousel from "./components/Carousel";
import Footer from "./components/Footer";
import { altData } from "./data";

export default function App() {
  return (
    <Router>
      {/* The main wrapper ensures the theme background covers everything */}
      <div className="min-h-screen bg-white dark:bg-slate-950 transition-colors duration-500">
        <Navbar />
        
        <main>
          {/* Hero usually doesn't need top padding if it's full-screen */}
          <Hero />
          
          {/* Grouped Content Sections */}
          <div className="space-y-0"> 
            <About />
            <PrincipalMessage />
            
            <div className="bg-slate-50 dark:bg-slate-900/30">
              <Vision />
              <Mission />
            </div>

            <Events />
            <Carousel />

            {/* Dynamic Content */}
            {altData.map((item, i) => (
              <AltSection key={i} {...item} reverse={i % 2 === 1} />
            ))}
          </div>
        </main>

        <Footer />
      </div>
    </Router>
  );
}