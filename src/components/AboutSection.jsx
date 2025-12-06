import React from "react";
import { motion } from "framer-motion";

const AboutSection = () => {
  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-16">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

        {/* LEFT SIDE - PHOTO */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="relative flex justify-center lg:justify-end"
        >
          {/* Background Light Glow */}
          <motion.div
            initial={{ opacity: 0, scale: 0.7 }}
            whileInView={{ opacity: 0.3, scale: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="absolute inset-0 bg-gradient-to-r from-blue-600 to-cyan-500 blur-3xl opacity-30 scale-110 -z-10"
          ></motion.div>

          {/* Image Card */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="relative overflow-hidden rounded-3xl shadow-2xl border border-blue-500/20 
                       transform hover:scale-105 transition-all duration-500 
                       bg-clip-padding backdrop-filter backdrop-blur-xl bg-white/5"
          >
            <img
              src="https://i.ibb.co.com/JFQ3Wj5v/githube-Profile-removebg-preview.png"
              alt="Asikuzamman Riyad"
              className="w-full h-auto max-w-md object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
          </motion.div>

          {/* Floating Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="absolute -bottom-4 -right-4 bg-blue-600 text-white px-6 py-3 rounded-full 
                       shadow-xl font-semibold text-sm border border-blue-400"
          >
            Available for Work ✨
          </motion.div>
        </motion.div>

        {/* RIGHT SIDE - TEXT */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="space-y-8 text-center lg:text-left"
        >
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-blue-400 font-medium tracking-wider uppercase text-sm"
          >
            About me
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="text-5xl md:text-7xl font-bold bg-clip-text text-transparent 
                       bg-gradient-to-r from-white to-blue-300"
          >
            Asikuzamman
            <br />
            <span className="text-4xl md:text-6xl text-blue-400">Riyad</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="text-2xl font-light text-blue-200"
          >
            Full Stack Web Developer
          </motion.p>

          {/* Description Text */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="space-y-4 text-gray-300 text-lg leading-relaxed max-w-2xl"
          >
            <p>
              I am a passionate Full Stack Developer based in Bangladesh with hands-on experience in building modern web applications.
            </p>
            <p>
              My expertise includes <span className="text-cyan-400 font-semibold">MERN stack</span> (MongoDB, Express, React, Node.js), Firebase, and frontend development with Tailwind CSS and React.js.
            </p>
            <p>
              I focus on creating seamless user experiences, robust backend systems, and scalable web applications that make a real impact.
            </p>
          </motion.div>

          {/* Signature */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 }}
            className="pt-8"
          >
            <p className="text-3xl italic font-cursive text-blue-300">
              Asikuzamman Riyad
            </p>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4 }}
            className="flex flex-col sm:flex-row gap-4 pt-6"
          >
            <motion.a
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              href="#contact"
              className="px-8 py-4 bg-blue-600 hover:bg-blue-700 rounded-full font-medium 
                         transition-all duration-300 shadow-lg hover:shadow-blue-500/25 
                         border border-blue-400/50"
            >
              Hire Me
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              href="#projects"
              className="px-8 py-4 border-2 border-blue-400 text-blue-300 
                         hover:bg-blue-500/10 rounded-full font-medium 
                         transition-all duration-300"
            >
              View Projects →
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default AboutSection;
