import React from "react";
import { ArrowUp, Heart } from "lucide-react";
import { Button } from "./ui/button";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
      
      <div className="max-w-7xl mx-auto px-6 py-12 relative z-10">
        <div className="grid md:grid-cols-3 gap-8 items-center">
          {/* Left - Logo & Description */}
          <div>
            <h3 className="text-2xl font-bold mb-4">Sreedevi N Nair</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              Operations and People Development Leader with 12+ years of experience 
              in building high-performing teams and driving organizational excellence.
            </p>
          </div>

          {/* Center - Quick Links */}
          <div className="text-center">
            <h4 className="font-semibold mb-4 text-slate-200">Quick Links</h4>
            <div className="flex flex-wrap justify-center gap-4">
              {[
                { label: "About", href: "#about" },
                { label: "Skills", href: "#skills" },
                { label: "Experience", href: "#experience" },
                { label: "Projects", href: "#projects" },
                { label: "Contact", href: "#contact" }
              ].map((link) => (
                <button
                  key={link.label}
                  onClick={() => {
                    const element = document.querySelector(link.href);
                    if (element) {
                      element.scrollIntoView({ behavior: "smooth" });
                    }
                  }}
                  className="text-slate-300 hover:text-white text-sm transition-colors duration-200 hover:-translate-y-0.5 transform"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Right - Back to Top */}
          <div className="text-right">
            <Button
              onClick={scrollToTop}
              variant="outline"
              className="border-slate-600 text-slate-300 hover:bg-slate-800 hover:text-white hover:border-slate-500 mb-4"
            >
              <ArrowUp className="w-4 h-4 mr-2" />
              Back to Top
            </Button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-700 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center space-x-2 text-slate-400 text-sm">
              <span>© {currentYear} Sreedevi N Nair. All rights reserved.</span>
            </div>
            
            <div className="flex items-center space-x-2 text-slate-400 text-sm">
              <span>Built with</span>
              <Heart className="w-4 h-4 text-red-400" />
              <span>using React & Tailwind CSS</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;