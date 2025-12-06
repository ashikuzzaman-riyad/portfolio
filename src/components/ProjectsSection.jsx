import React from "react";
import { motion } from "framer-motion";

const ProjectsSection = () => {
  const projects = [
    {
      title: "EcoTrack App",
      description: "A sustainability-focused app to track eco-friendly activities.",
      link: "https://classy-torte-64714b.netlify.app/",
      image: "https://i.ibb.co.com/vx4kVyM1/Screenshot-2025-12-06-110709.png",
    },
    {
      title: "ZapShift Delivery",
      description: "A modern delivery platform connecting users with local couriers.",
      link: "https://my-zap-shift-app.web.app/",
      image: "https://i.ibb.co.com/MkjStwHh/Screenshot-2025-12-06-110942.png",
    },
    {
      title: "VortexGear",
      description: "An e-commerce website built with Next.js & React.",
      link: "https://my-first-nextjs-app-vufi.vercel.app/",
      image: "https://i.ibb.co.com/W4MwjJLN/Screenshot-2025-12-06-111516.png",
    },
  ];

  return (
    <motion.section
      id="projects"
      className="min-h-screen py-20 px-6"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          <p className="text-blue-400 font-medium tracking-wider uppercase text-sm mb-4">
            Projects
          </p>
          <h2 className="text-5xl md:text-7xl font-bold text-white">
            My{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-300">
              Work
            </span>
          </h2>
        </motion.div>

        {/* Project Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="relative overflow-hidden rounded-3xl shadow-xl border border-white/10 
                        bg-white/5 backdrop-blur-xl cursor-pointer"
              initial={{ opacity: 0, y: 60, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.7, delay: index * 0.2 }}
              whileHover={{ scale: 1.06, rotate: 0.5 }}
              viewport={{ once: true }}
            >
              {/* Image Animated */}
              <motion.img
                src={project.image}
                alt={project.title}
                className="w-full h-64 object-cover rounded-3xl"
                initial={{ scale: 1.1 }}
                whileHover={{ scale: 1.2 }}
                transition={{ duration: 0.4 }}
              />

              {/* Overlay */}
              <div
                className="absolute inset-0 rounded-3xl 
                bg-gradient-to-t from-black/70 via-black/30 to-transparent"
              ></div>

              {/* Text */}
              <motion.div
                className="absolute bottom-5 left-5 right-5 z-10"
                initial={{ opacity: 0, y: 20 }}
                whileHover={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                <h3 className="text-2xl font-bold text-white drop-shadow">
                  {project.title}
                </h3>
                <p className="text-white/90 text-sm mt-1 drop-shadow">
                  {project.description}
                </p>

                {/* Button */}
                <motion.a
                  href={project.link}
                  className="inline-block mt-3 px-4 py-2 rounded-full 
                           bg-blue-600/90 hover:bg-blue-700 
                           text-white font-medium transition-all duration-300 shadow-lg"
                  whileHover={{ scale: 1.1 }}
                >
                  View Project
                </motion.a>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default ProjectsSection;
