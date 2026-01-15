import { motion } from "framer-motion";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    explore: ["About Us", "Principal's Desk", "Vision & Mission", "Events"],
    resources: ["CBSE Portals", "Student Login", "Alumni Association", "Careers"],
    contact: [
      "Naval Base, Kochi, Kerala 682004",
      "Phone: +91 484 287 4521",
      "Email: ncskochi@gmail.com"
    ]
  };

  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-8 transition-colors">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Column 1: School Brand */}
          <div className="col-span-1 lg:col-span-1">
            <h2 className="text-white text-2xl font-bold mb-6">
              NCS <span className="text-blue-500">Kochi</span>
            </h2>
            <p className="text-sm leading-relaxed mb-6 text-gray-400">
              Empowering the next generation of leaders within the secure and 
              academic-rich environment of the Southern Naval Command. 
              Excellence in education since 1986.
            </p>
            <div className="flex gap-4">
              {/* Social Icons Placeholder */}
              {['facebook', 'twitter', 'instagram', 'youtube'].map((social) => (
                <div key={social} className="w-8 h-8 rounded-full bg-gray-800 hover:bg-blue-600 transition-colors flex items-center justify-center cursor-pointer">
                  <span className="sr-only">{social}</span>
                  <div className="w-4 h-4 bg-white/20 rounded-sm"></div>
                </div>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-white font-bold mb-6 uppercase text-xs tracking-widest">Explore</h3>
            <ul className="space-y-4">
              {footerLinks.explore.map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase().split(' ')[0]}`} className="hover:text-blue-400 transition-colors text-sm">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Resources */}
          <div>
            <h3 className="text-white font-bold mb-6 uppercase text-xs tracking-widest">Resources</h3>
            <ul className="space-y-4">
              {footerLinks.resources.map((link) => (
                <li key={link}>
                  <a href="#" className="hover:text-blue-400 transition-colors text-sm">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Us */}
          <div>
            <h3 className="text-white font-bold mb-6 uppercase text-xs tracking-widest">Find Us</h3>
            <ul className="space-y-4">
              {footerLinks.contact.map((item, index) => (
                <li key={index} className="text-sm leading-relaxed">
                  {item}
                </li>
              ))}
            </ul>
            {/* Small map indicator */}
            <div className="mt-4 w-full h-24 bg-gray-800 rounded-lg overflow-hidden relative">
                <div className="absolute inset-0 flex items-center justify-center text-[10px] text-gray-500 italic uppercase">
                  Google Maps Preview
                </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-[1px] w-full bg-gray-800 mb-8"></div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:row items-center justify-between gap-4 text-xs text-gray-500">
          <p>© {currentYear} Navy Children School Kochi. All Rights Reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Use</a>
            <a href="#" className="hover:text-white transition-colors">Sitemap</a>
          </div>
        </div>

      </div>
    </footer>
  );
}