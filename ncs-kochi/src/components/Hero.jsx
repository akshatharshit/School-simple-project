import { motion } from "framer-motion";
// Importing the image from your assets folder
import heroBg from "../assets/section7.jpeg";

export default function Hero() {
  
  // Animation variants for staggered entrance
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3, // Delay between each element appearing
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.8, ease: "easeOut" } 
    },
  };

  return (
    <section id="hero" className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      
      {/* 1. Background Image with Slow Zoom Effect */}
      <motion.div 
        className="absolute inset-0 w-full h-full"
        initial={{ scale: 1.2 }}
        animate={{ scale: 1 }}
        transition={{ duration: 10, ease: "easeOut" }}
      >
        <img 
          src={heroBg} 
          alt="NCS Kochi Campus" 
          className="w-full h-full object-cover"
        />
      </motion.div>

      {/* 2. Dark Gradient Overlay (Crucial for text readability) */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70"></div>

      {/* 3. Hero Content */}
      <motion.div 
        className="relative z-10 text-center px-4 max-w-4xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants}>
          <span className="inline-block py-1 px-3 rounded-full bg-blue-600/30 border border-blue-400/30 text-blue-100 text-sm font-semibold tracking-wider mb-4 backdrop-blur-sm">
            EST. 1986
          </span>
        </motion.div>

        <motion.h1 
          variants={itemVariants} 
          className="text-5xl md:text-7xl font-extrabold text-white tracking-tight leading-tight drop-shadow-lg"
        >
          Navy Children School <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-white">
            Kochi
          </span>
        </motion.h1>

        <motion.p 
          variants={itemVariants} 
          className="mt-6 text-lg md:text-2xl text-gray-200 font-light max-w-2xl mx-auto leading-relaxed"
        >
          Fostering <span className="text-blue-300 font-medium">Excellence</span>, 
          instilling <span className="text-blue-300 font-medium">Discipline</span>, 
          and nurturing <span className="text-blue-300 font-medium">Holistic Growth</span> for the leaders of tomorrow.
        </motion.p>

        {/* Buttons */}
        <motion.div 
          variants={itemVariants} 
          className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <button className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-semibold text-lg transition-all transform hover:scale-105 shadow-lg shadow-blue-600/30">
            Explore Admissions
          </button>
          <button className="px-8 py-3 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white rounded-full font-semibold text-lg transition-all">
            View Campus
          </button>
        </motion.div>
      </motion.div>

      {/* 4. Scroll Indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 text-white/70"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ delay: 2, duration: 1.5, repeat: Infinity }}
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </motion.div>

    </section>
  );
}