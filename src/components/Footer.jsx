import React from "react";
import { FaGithub, FaLinkedinIn, FaTwitter } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-t from-black via-gray-900 to-blue-950 text-white py-12 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">

        {/* Left: Name / Logo */}
        <div className="text-center md:text-left">
          <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent 
                         bg-gradient-to-r from-blue-400 to-cyan-300">
            Asikuzamman Riyad
          </h2>
          <p className="text-gray-400 mt-2 text-sm">
            MERNv Stack Web Developer | Bangladesh
          </p>
        </div>

        {/* Center: Quick Links */}
        <div className="flex flex-col md:flex-row items-center gap-6">
          <a href="#about" className="text-gray-300 hover:text-blue-400 transition">
            About
          </a>
          <a href="#projects" className="text-gray-300 hover:text-blue-400 transition">
            Projects
          </a>
          <a href="#contact" className="text-gray-300 hover:text-blue-400 transition">
            Contact
          </a>
        </div>

        {/* Right: Social Icons */}
        <div className="flex items-center gap-4">
          <a
            href="https://github.com/ashikuzzaman-riyad"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 
                       hover:bg-blue-600 hover:border-blue-400 transition-all duration-300"
          >
            <FaGithub className="w-5 h-5 text-white" />
          </a>
          <a
            href="https://linkedin.com/in/ashikuzzaman-riyad"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 
                       hover:bg-blue-600 hover:border-blue-400 transition-all duration-300"
          >
            <FaLinkedinIn className="w-5 h-5 text-white" />
          </a>
          <a
            href="https://twitter.com/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 
                       hover:bg-blue-600 hover:border-blue-400 transition-all duration-300"
          >
            <FaTwitter className="w-5 h-5 text-white" />
          </a>
        </div>
      </div>

      {/* Bottom: Copyright */}
      <div className="mt-12 text-center text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} Asikuzamman Riyad. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
