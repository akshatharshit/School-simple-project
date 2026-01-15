import { motion } from "framer-motion";
import visionBg from "../assets/section3.jpeg";

export default function Vision() {
  const pillars = [
    { icon: "🧠", title: "Intellect", desc: "Sound analytical foundation" },
    { icon: "🛡️", title: "Character", desc: "Integrity and resilience" },
    { icon: "⚖️", title: "Values", desc: "Strong moral compass" },
    { icon: "🚀", title: "Competence", desc: "Ready for a changing world" },
  ];

  return (
    <section id="vision" className="relative py-24 overflow-hidden">
      
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={visionBg} 
          alt="Vision Background" 
          className="w-full h-full object-cover opacity-20 dark:opacity-10"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white via-white/80 to-white dark:from-gray-900 dark:via-gray-900/80 dark:to-gray-900"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block py-1 px-4 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-xs font-bold uppercase tracking-[0.3em] mb-6">
            The North Star
          </span>
          <h2 className="text-4xl md:text-6xl font-black text-gray-900 dark:text-white mb-8 tracking-tight">
            Our <span className="text-blue-600">Vision</span>
          </h2>
        </motion.div>

        {/* Main Vision Card */}
        <motion.div
          className="bg-white/40 dark:bg-gray-800/40 backdrop-blur-xl border border-white/50 dark:border-gray-700/50 p-8 md:p-16 rounded-[2rem] shadow-2xl max-w-4xl mx-auto mb-16"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 100, delay: 0.2 }}
        >
          <p className="text-2xl md:text-4xl font-medium text-gray-800 dark:text-gray-200 leading-tight md:leading-snug italic font-serif">
            "To prepare <span className="text-blue-600 font-bold not-italic">proud and capable</span> citizens of tomorrow, 
            equipped to tackle global challenges with a sound intellectual base and unwavering moral values."
          </p>
        </motion.div>

        {/* The Four Pillars Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar, index) => (
            <motion.div
              key={index}
              className="p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-xl transition-all group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 + (index * 0.1) }}
            >
              <div className="text-3xl mb-3 transform group-hover:scale-110 transition-transform">
                {pillar.icon}
              </div>
              <h3 className="font-bold text-gray-900 dark:text-white mb-1">
                {pillar.title}
              </h3>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                {pillar.desc}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}