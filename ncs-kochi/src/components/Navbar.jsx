import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import useScrollSpy from "../hooks/useScrollSpy"; 

// Professional SVG Icons
const SunIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>);
const MoonIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>);
const MenuIcon = ({ isOpen }) => (
  <svg className={`w-6 h-6 transition-transform duration-300 ${isOpen ? 'rotate-90' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    {isOpen ? (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    ) : (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
    )}
  </svg>
);

const ChevronDown = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="6 9 12 15 18 9"></polyline>
  </svg>
);

export default function Navbar() {
  // 1. Better State Initialization
  const [dark, setDark] = useState(() => {
    if (typeof window !== "undefined") {
      // Check local storage OR browser preference
      const savedTheme = localStorage.getItem("theme");
      if (savedTheme) return savedTheme === "dark";
      return window.matchMedia("(prefers-color-scheme: dark)").matches;
    }
    return false;
  });
  
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const sections = ["hero", "about", "principal", "vision", "mission", "events"];
  const active = useScrollSpy(sections);

  // 2. Optimized Theme Effect
  useEffect(() => {
    const root = window.document.documentElement;
    if (dark) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [dark]);

  // Scroll Handler
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
    setOpen(false);
  };

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
      scrolled 
        ? "bg-white/95 dark:bg-slate-950/95 backdrop-blur-lg shadow-2xl py-2" 
        : "bg-transparent py-5"
    }`}>
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 md:px-6">
        
        {/* Logo */}
        <motion.div 
          className="flex items-center gap-2 cursor-pointer group"
          onClick={() => scrollToSection('hero')}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
        >
          <motion.div 
            className="w-10 h-10 bg-linear-to-br from-blue-500 to-blue-700 rounded-xl flex items-center justify-center text-white font-bold shadow-lg"
            whileHover={{ rotate: 12, boxShadow: "0 20px 25px -5px rgba(59, 130, 246, 0.5)" }}
          >
            N
          </motion.div>
          <div>
            <h1 className="font-black text-xl tracking-tight text-slate-900 dark:text-white">
              NCS <span className="bg-linear-to-r from-blue-500 to-blue-600 bg-clip-text text-transparent">Kochi</span>
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Excellence in Education</p>
          </div>
        </motion.div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-1">
          {sections.map((id) => (
            <motion.button
              key={id}
              onClick={() => scrollToSection(id)}
              className={`px-4 py-2 text-sm font-semibold capitalize transition-all rounded-full relative overflow-hidden ${
                active === id 
                ? "text-blue-600 dark:text-blue-400" 
                : "text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400"
              }`}
              whileHover={{ y: -2 }}
              whileTap={{ y: 0 }}
            >
              {id}
              {active === id && (
                <motion.span 
                  className="absolute inset-0 bg-blue-50 dark:bg-blue-900/20 rounded-full -z-10"
                  layoutId="activeNav"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </motion.button>
          ))}

          {/* Separator */}
          <div className="w-px h-6 bg-slate-200 dark:bg-slate-700 mx-4"></div>

          <motion.button 
            onClick={() => setDark(!dark)} 
            className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-yellow-400 hover:ring-2 ring-blue-500/50 transition-all"
            aria-label="Toggle Dark Mode"
            whileHover={{ scale: 1.1, rotate: 20 }}
            whileTap={{ scale: 0.95 }}
          >
            <motion.div
              key={dark ? 'sun' : 'moon'}
              initial={{ rotate: -180, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 180, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {dark ? <SunIcon /> : <MoonIcon />}
            </motion.div>
          </motion.button>
        </div>

        {/* Mobile Controls */}
        <div className="md:hidden flex items-center gap-2">
          <motion.button 
            onClick={() => setDark(!dark)} 
            className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-yellow-400"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            {dark ? <SunIcon /> : <MoonIcon />}
          </motion.button>
          <motion.button 
            onClick={() => setOpen(!open)} 
            className="p-2 text-slate-800 dark:text-white bg-slate-100 dark:bg-slate-800 rounded-lg"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <MenuIcon isOpen={open} />
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu */}
      <motion.div 
        className={`md:hidden absolute top-full left-0 w-full bg-white dark:bg-slate-950 shadow-2xl border-t dark:border-slate-800 overflow-hidden ${
          open ? "visible" : "invisible"
        }`}
        initial={{ height: 0, opacity: 0 }}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="flex flex-col p-6 gap-2">
          {sections.map((id, index) => (
            <motion.button
              key={id}
              onClick={() => scrollToSection(id)}
              className={`capitalize text-left text-lg font-bold p-3 rounded-xl transition-all ${
                active === id 
                ? "bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400" 
                : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800"
              }`}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: open ? 0 : -20, opacity: open ? 1 : 0 }}
              transition={{ delay: index * 0.05 }}
            >
              {id}
            </motion.button>
          ))}
        </div>
      </motion.div>
    </nav>
  );
}