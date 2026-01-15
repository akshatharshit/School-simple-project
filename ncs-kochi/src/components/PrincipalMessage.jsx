import { motion } from "framer-motion";
import principalImg from "../assets/section2.jpeg";

export default function PrincipalMessage() {
  return (
    <section id="principal" className="py-24 bg-slate-50 dark:bg-slate-950 transition-colors">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
          {/* Image & Badge Side */}
          <motion.div 
            className="w-full lg:w-5/12 relative"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative group">
              {/* Abstract decorative shape */}
              <div className="absolute -top-6 -left-6 w-32 h-32 bg-blue-600/10 rounded-full blur-3xl"></div>
              
              <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src={principalImg} 
                  alt="Principal Ajeena A P" 
                  className="w-full h-[550px] object-cover transition-transform duration-700 group-hover:scale-105"
                />
                
                {/* Floating Experience Badge */}
                <div className="absolute top-6 right-6 bg-white/90 dark:bg-gray-800/90 backdrop-blur-md p-4 rounded-xl shadow-lg border border-white/20">
                  <p className="text-blue-600 font-bold text-2xl leading-none">25+</p>
                  <p className="text-gray-600 dark:text-gray-400 text-[10px] uppercase tracking-tighter font-bold">Years of Legacy</p>
                </div>
              </div>

              {/* Decorative Frame */}
              <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-blue-600/30 rounded-2xl -z-10 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-500"></div>
            </div>
          </motion.div>

          {/* Message Side */}
          <motion.div 
            className="w-full lg:w-7/12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="h-[2px] w-10 bg-blue-600"></span>
              <span className="text-blue-600 font-bold tracking-[0.2em] text-xs uppercase">Message from Leadership</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-8">
              Guiding Minds, <br />
              <span className="text-blue-600 underline decoration-blue-200 underline-offset-8">Shaping Futures.</span>
            </h2>

            <div className="relative">
              {/* Large SVG Quote Mark */}
              <svg className="absolute -top-10 -left-8 w-20 h-20 text-blue-600/10 dark:text-blue-400/5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H15.017C14.4647 8 14.017 7.55228 14.017 7V5C14.017 4.44772 14.4647 4 15.017 4H19.017C21.2261 4 23.017 5.79086 23.017 8V15C23.017 18.3137 20.3307 21 17.017 21H14.017ZM1.017 21L1.017 18C1.017 16.8954 1.91243 16 3.017 16H6.017C6.56928 16 7.017 15.5523 7.017 15V9C7.017 8.44772 6.56928 8 6.017 8H2.017C1.46472 8 1.017 7.55228 1.017 7V5C1.017 4.44772 1.46472 4 2.017 4H6.017C8.22614 4 10.017 5.79086 10.017 8V15C10.017 18.3137 7.33071 21 4.017 21H1.017Z" />
              </svg>

              <div className="space-y-6 relative z-10">
                <p className="text-xl italic text-gray-700 dark:text-gray-300 leading-relaxed font-serif">
                  "A disciplined life extends far beyond simple rule-following; it is the intentional cultivation of habits that foster personal growth and long-term success."
                </p>
                
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                  Through our unique pedagogy, we empower students to manage their time effectively and make thoughtful decisions. Resilience is our cornerstone, ensuring our students are prepared for the dynamic challenges of the 21st century.
                </p>
                
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                  We invite you to join us in this journey of holistic development, where every child's potential is recognized, nurtured, and celebrated.
                </p>
              </div>
            </div>

            <div className="mt-10 pt-8 border-t border-gray-200 dark:border-gray-800 flex items-center justify-between">
              <div>
                <p className="text-2xl font-serif italic text-gray-900 dark:text-white">Mrs. Ajeena A P</p>
                <p className="text-blue-600 font-bold text-sm tracking-widest uppercase mt-1">Principal, NCS Kochi</p>
              </div>
              
              {/* Optional Signature Placeholder */}
              <div className="hidden sm:block opacity-30 dark:opacity-20">
                 <span className="font-serif italic text-3xl select-none">AjeenaAP</span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}