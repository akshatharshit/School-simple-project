import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

// Importing your assets
import img1 from "../assets/section1.jpeg";
import img2 from "../assets/section2.jpeg";
import img3 from "../assets/section3.jpeg";
import img4 from "../assets/section4.jpeg";

const items = [
  { id: 1, title: "Modern Infrastructure", category: "Campus", img: img1, desc: "State-of-the-art labs and smart classrooms." },
  { id: 2, title: "Leadership Excellence", category: "Mentorship", img: img2, desc: "Guided by the finest educators in the nation." },
  { id: 3, title: "Holistic Development", category: "Vision", img: img3, desc: "Balancing academics with sports and arts." },
  { id: 4, title: "Global Competence", category: "Future", img: img4, desc: "Preparing students for international challenges." },
];

export default function Carousel() {
  const targetRef = useRef(null);
  
  // This tracks the horizontal scroll progress
  const { scrollXProgress } = useScroll({
    container: targetRef,
  });

  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-950 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-12 flex justify-between items-end">
        <div>
          <span className="text-blue-600 font-bold tracking-widest uppercase text-xs">Spotlight</span>
          <h2 className="text-4xl font-black text-gray-900 dark:text-white mt-2">Campus <span className="text-blue-600">Highlights</span></h2>
        </div>
        
        {/* Scroll Progress Bar */}
        <div className="hidden md:block w-48 h-1 bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden">
          <motion.div 
            style={{ scaleX: scrollXProgress }}
            className="h-full bg-blue-600 origin-left"
          />
        </div>
      </div>

      {/* Draggable Area */}
      <motion.div 
        ref={targetRef}
        className="flex gap-8 overflow-x-scroll no-scrollbar cursor-grab active:cursor-grabbing px-6 pb-12"
        style={{ scrollSnapType: "x mandatory" }}
      >
        {items.map((item) => (
          <Card key={item.id} item={item} />
        ))}
      </motion.div>
    </section>
  );
}

function Card({ item }) {
  return (
    <motion.div
      style={{ scrollSnapAlign: "center" }}
      whileHover={{ y: -10 }}
      className="relative shrink-0 w-[300px] md:w-[450px] h-[500px] rounded-[2.5rem] overflow-hidden group shadow-2xl"
    >
      {/* Background Image */}
      <img 
        src={item.img} 
        alt={item.title} 
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent transition-opacity duration-300 group-hover:opacity-80"></div>

      {/* Content Card (Glassmorphism) */}
      <div className="absolute bottom-6 left-6 right-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-3xl"
        >
          <span className="text-blue-400 font-bold uppercase text-[10px] tracking-[0.3em] mb-2 block">
            {item.category}
          </span>
          <h3 className="text-white text-2xl font-bold mb-2 tracking-tight">
            {item.title}
          </h3>
          <p className="text-gray-300 text-sm leading-relaxed opacity-0 group-hover:opacity-100 h-0 group-hover:h-auto transition-all duration-500 overflow-hidden">
            {item.desc}
          </p>
          
          <button className="mt-4 flex items-center gap-2 text-white text-xs font-bold uppercase tracking-wider group/btn">
            View Details 
            <span className="group-hover/btn:translate-x-1 transition-transform">→</span>
          </button>
        </motion.div>
      </div>
    </motion.div>
  );
}