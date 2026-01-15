import { motion } from "framer-motion";
import img1 from "../assets/section4.jpeg";
export default function AltSection({ title, subtitle, text, img, reverse, badge }) {
  return (
    <section className="relative py-20 overflow-hidden bg-white dark:bg-gray-900 transition-colors">
      
      {/* Decorative Background Accent */}
      <div className={`absolute top-1/4 ${reverse ? '-right-20' : '-left-20'} w-80 h-80 bg-blue-100 dark:bg-blue-900/10 rounded-full blur-3xl -z-0 opacity-50`}></div>

      <div
        className={`relative z-10 max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12 lg:gap-20 px-6 ${
          reverse ? "md:flex-row-reverse" : ""
        }`}
      >
        {/* Image Container with Custom Frame */}
        <motion.div 
          className="w-full md:w-1/2 relative group"
          initial={{ opacity: 0, x: reverse ? 60 : -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* Creative Border Box */}
          <div className={`absolute -bottom-4 -right-4 w-full h-full border-2 border-blue-600/20 rounded-2xl -z-10 group-hover:translate-x-1 group-hover:translate-y-1 transition-transform duration-500 ${reverse ? '!-left-4 !-bottom-4' : ''}`}></div>
          
          <div className="overflow-hidden rounded-2xl shadow-2xl bg-gray-200 dark:bg-gray-800">
            <img
              src={img1}
              alt={title}
              className="w-full aspect-[4/3] object-cover transform group-hover:scale-105 transition-transform duration-700"
            />
          </div>

          {/* Optional Overlay Badge */}
          {badge && (
            <div className="absolute -top-4 left-4 bg-blue-600 text-white text-[10px] font-bold uppercase tracking-widest px-4 py-2 rounded-full shadow-lg">
              {badge}
            </div>
          )}
        </motion.div>

        {/* Content Container */}
        <motion.div
          className="w-full md:w-1/2"
          initial={{ opacity: 0, x: reverse ? -60 : 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
        >
          {subtitle && (
            <span className="text-blue-600 font-bold uppercase tracking-[0.2em] text-xs mb-3 block">
              {subtitle}
            </span>
          )}
          
          <h3 className="text-3xl lg:text-4xl font-extrabold mb-6 text-gray-900 dark:text-white leading-tight">
            {title}
          </h3>
          
          <div className="space-y-4">
            {/* Logic to handle text as array or string */}
            {Array.isArray(text) ? (
              text.map((p, i) => (
                <p key={i} className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed">
                  {p}
                </p>
              ))
            ) : (
              <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed italic border-l-4 border-blue-600/30 pl-4">
                {text}
              </p>
            )}
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="mt-8 px-6 py-2 border-2 border-blue-600 text-blue-600 dark:text-blue-400 font-bold rounded-lg hover:bg-blue-600 hover:text-white transition-all duration-300 text-sm"
          >
            Learn More
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}