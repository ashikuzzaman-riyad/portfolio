import React from "react";
import { Code, LayoutDashboard, Server, Monitor } from "lucide-react";
import { motion } from "framer-motion";

const services = [
  {
    icon: <Code className="w-10 h-10 text-white" />,
    title: "Web Development",
    description:
      "Building modern, responsive, and scalable web applications using React, Tailwind CSS, Node.js, and MongoDB.",
  },
  {
    icon: <LayoutDashboard className="w-10 h-10 text-white" />,
    title: "UI/UX Design",
    description:
      "Designing intuitive and visually appealing user interfaces that provide seamless user experiences.",
  },
  {
    icon: <Server className="w-10 h-10 text-white" />,
    title: "Backend Development",
    description:
      "Creating robust and secure backend systems, RESTful APIs, and integrating databases like MongoDB & Firebase.",
  },
  {
    icon: <Monitor className="w-10 h-10 text-white" />,
    title: "Full Stack Solutions",
    description:
      "Delivering complete end-to-end solutions, from frontend to backend, for modern web applications.",
  },
];

const ServicesSection = () => {
  return (
    <motion.section
      id="services"
      className="py-20 px-6"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      {/* Header */}
      <motion.div
        className="max-w-7xl mx-auto text-center mb-16"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.8 }}
      >
        <p className="text-blue-400 uppercase tracking-wider font-medium text-sm">
          Services
        </p>
        <h2 className="text-5xl md:text-6xl font-bold text-white mt-4">
          What I{" "}
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-300">
            offer
          </span>
        </h2>
      </motion.div>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
        {services.map((service, index) => (
          <motion.div
            key={index}
            className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 
                       flex flex-col items-start gap-4 shadow-2xl cursor-pointer"
            initial={{ opacity: 0, y: 60, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: index * 0.2 }}
            whileHover={{
              scale: 1.06,
              rotate: 0.8,
              boxShadow: "0px 0px 35px rgba(0, 140, 255, 0.4)",
            }}
            viewport={{ once: true }}
          >
            {/* Icon animation */}
            <motion.div
              className="p-4 rounded-xl bg-blue-600/30 backdrop-blur-sm border border-blue-400/20 mb-4"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: index * 0.2 + 0.5, type: "spring", stiffness: 120 }}
              whileHover={{ scale: 1.2 }}
            >
              {service.icon}
            </motion.div>

            <h3 className="text-xl font-semibold text-white">{service.title}</h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              {service.description}
            </p>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
};

export default ServicesSection;
