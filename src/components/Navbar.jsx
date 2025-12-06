import React, { useState } from "react";
import GooeyNav from "./GooeyNav";
import { FaGithub } from "react-icons/fa6";

const Navbar = () => {
  const navItems = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
    { label: "Services", href: "#services" },
    { label: "Skills", href: "#skills" },
  ];

  const [darkMode, setDarkMode] = useState(true);

  const githubUrl = "https://github.com/ashikuzzaman-riyad";

  return (
    <header
      className={`sticky top-0 left-0 w-full z-50 backdrop-blur-md transition-colors duration-300 ${
        darkMode
          ? "bg-black/70 text-white border-b border-gray-800"
          : "bg-white text-black border-b border-gray-200"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between px-6 py-4">
        {/* Left: Name */}
        <a
          href="#top"
          className={`text-xl font-bold tracking-wider transition duration-300 ${
            darkMode ? "text-white" : "text-black"
          }`}
        >
          Asikuzamman Riyad
        </a>

        {/* Center: GooeyNav */}
        <div className="flex justify-center flex-1 mx-4">
          <GooeyNav
            items={navItems}
            animationTime={800}
            particleCount={20}
            particleDistances={[100, 20]}
            particleR={120}
            timeVariance={400}
            colors={
              darkMode
                ? ["#38BDF8", "#60A5FA", "#93C5FD", "#BFDBFE", "#E0F2FE"]
                : ["#1E40AF", "#3B82F6", "#60A5FA", "#93C5FD", "#D6E4FF"]
            } // 밝은 text/colors for dark mode
            initialActiveIndex={0}
            textColor={darkMode ? "#FFFFFF" : "#000000"} // এটা দিতে পারলে text show হবে
          />
        </div>

        {/* Right: GitHub Button */}
        <div className="flex items-center gap-4">
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`flex items-center gap-2 px-4 py-2 text-sm rounded-full transition duration-300 shadow-xl ${
              darkMode
                ? "bg-gray-800 text-white border border-gray-700 hover:bg-gray-700 hover:border-sky-500"
                : "bg-gray-200 text-black border border-gray-300 hover:bg-gray-300 hover:border-sky-500"
            }`}
          >
            <FaGithub className="w-5 h-5" />
            GitHub
          </a>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
