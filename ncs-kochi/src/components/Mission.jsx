import { motion } from "framer-motion";
import missionImg from "../assets/section4.jpeg";

export default function Mission() {
  const missionPoints = [
    {
      title: "Holistic Excellence",
      desc: "Imparting education that ensures success across all walks of life.",
      icon: "🎯"
    },
    {
      title: "Collective Effort",
      desc: "Every member of our community strives together to make NCS 'The Best'.",
      icon: "🤝"
    },
    {
      title: "Supportive Environment",
      desc: "Fostering a space where every student can thrive and achieve their goals.",
      icon: "🌟"
    }
  ];

  return (
    <section id="mission" className="py-24 bg-gray-50 dark:bg-gray-950 transition-colors overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Side: Image with Decorative Elements */}
          <motion.div 
            className="relative order-2 lg:order-1"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative z-10">
              <img 
                src={missionImg} 
                alt="Our Mission in Action" 
                className="rounded-3xl shadow-2xl w-full object-cover aspect-[4/5] lg:aspect-auto lg:h-[600px]"
              />
              {/* Floating Overlay Card */}
              <div className="absolute -bottom-6 -right-6 bg-blue-600 p-8 rounded-2xl shadow-xl hidden md:block">
                <p className="text-white font-bold text-xl leading-tight">
                  Striving for <br /> Greatness <br /> Every Day.
                </p>
              </div>
            </div>
            {/* Background Decoration */}
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-blue-200/50 dark:bg-blue-900/20 rounded-full blur-3xl -z-0"></div>
          </motion.div>

          {/* Right Side: Content */}
          <motion.div 
            className="order-1 lg:order-2"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-xs font-bold uppercase tracking-widest mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              Our Commitment
            </div>

            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-8 leading-tight">
              Empowering Students to <br />
              <span className="text-blue-600 italic">Lead and Succeed.</span>
            </h2>

            {/* Mission Point Cards */}
            <div className="space-y-6 mb-10">
              {missionPoints.map((point, index) => (
                <motion.div 
                  key={index}
                  className="flex gap-4 p-5 rounded-2xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-md transition-shadow"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                >
                  <div className="text-3xl">{point.icon}</div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">{point.title}</h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">{point.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.p 
              className="text-gray-600 dark:text-gray-400 italic text-lg border-l-4 border-blue-600 pl-4 py-2"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              "Join us in our journey to make a difference in the community. Together, we can create a brighter future for all."
            </motion.p>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="mt-10 px-8 py-4 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-xl font-bold shadow-lg flex items-center gap-3 group"
            >
              Get Involved
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </motion.button>
          </motion.div>

        </div>
      </div>
    </section>
  );
}