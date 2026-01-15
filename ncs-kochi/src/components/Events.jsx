import { motion } from "framer-motion";
// Importing your event assets
import eventImg1 from "../assets/section5.jpeg";
import eventImg2 from "../assets/section6.jpeg";
import eventImg3 from "../assets/section4.jpeg"; // Re-using an asset or using another available one

export default function Events() {
  const events = [
    { 
      title: "Annual Day 2025", 
      date: "Mar 28", 
      desc: "A grand celebration of talent, culture, and academic achievements.",
      img: eventImg1,
      size: "lg" // This will be our featured large card
    },
    { 
      title: "Sports Meet", 
      date: "Nov 10", 
      desc: "Inter-house athletics and championship games.",
      img: eventImg2,
      size: "sm"
    },
    { 
      title: "Leadership Camp", 
      date: "July 15", 
      desc: "Building the leaders of tomorrow through outdoor grit.",
      img: eventImg3,
      size: "sm"
    }
  ];

  return (
    <section id="events" className="py-24 bg-white dark:bg-gray-900 transition-colors">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-blue-600 font-bold tracking-widest uppercase text-xs">Campus Life</span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mt-2">
              Upcoming <span className="text-blue-600">&</span> Past Events
            </h2>
          </div>
          <motion.button 
            whileHover={{ x: 5 }}
            className="text-blue-600 font-semibold flex items-center gap-2 group"
          >
            View Full Calendar 
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </motion.button>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-6 h-auto md:h-[600px]">
          {events.map((e, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className={`relative overflow-hidden rounded-3xl group shadow-xl ${
                e.size === "lg" ? "md:col-span-2 md:row-span-2" : "col-span-1"
              }`}
            >
              {/* Event Image */}
              <img 
                src={e.img} 
                alt={e.title} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>

              {/* Date Badge */}
              <div className="absolute top-4 left-4 bg-white/90 dark:bg-gray-800/90 backdrop-blur-md px-3 py-1 rounded-xl shadow-lg">
                 <p className="text-blue-600 font-bold text-xs uppercase tracking-tighter">{e.date.split(' ')[0]}</p>
                 <p className="text-gray-900 dark:text-white font-black text-lg leading-none">{e.date.split(' ')[1]}</p>
              </div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 p-6 md:p-8 w-full">
                <h3 className={`font-bold text-white mb-2 ${e.size === "lg" ? "text-3xl" : "text-xl"}`}>
                  {e.title}
                </h3>
                <p className="text-gray-300 text-sm line-clamp-2 md:line-clamp-none opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {e.desc}
                </p>
                
                <motion.button 
                  className="mt-4 text-xs font-bold text-blue-400 uppercase tracking-widest flex items-center gap-2"
                >
                  Learn More <span>+</span>
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}