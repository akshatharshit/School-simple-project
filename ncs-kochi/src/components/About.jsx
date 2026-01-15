import { motion } from "framer-motion";
// Using section1.jpeg for the campus/building shot
import aboutImg from "../assets/section1.jpeg";

export default function About() {
  const stats = [
    { label: "Founded", value: "1986" },
    { label: "Students", value: "2500+" },
    { label: "Faculty", value: "120+" },
    { label: "Labs", value: "15+" },
  ];

  return (
    <section id="about" className="py-24 bg-white dark:bg-gray-900 transition-colors">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Side: Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h4 className="text-blue-600 font-bold tracking-widest uppercase text-sm mb-3">
              Legacy of Excellence
            </h4>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-8 leading-tight">
              Rooted in Discipline, <br />
              <span className="text-blue-600">Driven by Discovery.</span>
            </h2>
            
            <div className="space-y-6 text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
              <p>
                Navy Children School (NCS), Kochi, established in <span className="text-gray-900 dark:text-white font-semibold">1986</span>, 
                operates under the prestigious <span className="italic text-blue-600">Navy Education Society, New Delhi</span>. 
                As a premier co-educational institution, we provide a nurturing environment for the children of naval personnel and civilians alike.
              </p>
              
              <p>
                Housed within the secure and serene <span className="text-gray-900 dark:text-white font-semibold">Naval Base, Southern Naval Command</span>, 
                our campus is designed to foster both academic rigor and physical well-being.
              </p>
            </div>

            {/* Feature List */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-center gap-3 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-100 dark:border-blue-800">
                <span className="text-2xl">🎓</span>
                <span className="text-sm font-semibold dark:text-gray-200">CBSE Affiliated (K-12)</span>
              </div>
              <div className="flex items-center gap-3 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-100 dark:border-blue-800">
                <span className="text-2xl">⚓</span>
                <span className="text-sm font-semibold dark:text-gray-200">Naval Base Campus</span>
              </div>
            </div>
          </motion.div>

          {/* Right Side: Image & Stats */}
          <div className="relative">
            <motion.div
              className="relative z-10"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <img 
                src={aboutImg} 
                alt="NCS Kochi Campus" 
                className="rounded-3xl shadow-2xl w-full h-[450px] object-cover"
              />
              
              {/* Floating Stats Card */}
              <div className="absolute -bottom-10 -left-10 hidden md:grid grid-cols-2 gap-4 bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center p-2">
                    <div className="text-2xl font-bold text-blue-600">{stat.value}</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider">{stat.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Decorative Background Circles */}
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-blue-100 dark:bg-blue-900/10 rounded-full -z-0 blur-3xl"></div>
          </div>

        </div>
      </div>
    </section>
  );
}