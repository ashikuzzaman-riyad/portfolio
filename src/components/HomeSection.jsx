import React from "react";
import { motion } from "framer-motion";
import { FaArrowDown, FaGithub, FaLinkedinIn, FaX } from "react-icons/fa6";
import { IoArrowForwardOutline } from "react-icons/io5";

const HomeSection = () => {
  return (
    <section className="relative min-h-screen pt-24 pb-12 px-4 sm:px-8 lg:px-16 overflow-hidden">

      {/* Background Infinite Glow */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.4, 0.7, 0.4],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-0 right-0 w-[450px] h-[450px] lg:w-[650px] lg:h-[650px] bg-sky-300/30 dark:bg-sky-700/40 blur-3xl rounded-full"
      />

      {/* Floating left orb */}
      <motion.div
        animate={{
          x: [0, -20, 0],
          y: [0, 20, 0],
          opacity: [0.3, 0.7, 0.3],
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-20 left-10 w-40 h-40 bg-sky-400/20 dark:bg-sky-700/30 blur-2xl rounded-full"
      />

      {/* Floating right orb */}
      <motion.div
        animate={{
          x: [0, 25, 0],
          y: [0, -25, 0],
          rotate: [0, 15, -15, 0],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-32 right-32 w-32 h-32 bg-cyan-400/20 dark:bg-cyan-600/30 blur-2xl rounded-full"
      />

      {/* Greeting (fade in once) */}
      <motion.header
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="absolute top-6 left-6 lg:left-16 flex items-center space-x-2 text-gray-600 dark:text-gray-300"
      >
        <span className="text-xl ml-35 ">👋</span>
        <span className="font-semibold ">Hello, I'm</span>
      </motion.header>

      <div className="container mx-auto flex flex-col lg:flex-row items-center justify-between relative z-10">

        {/* LEFT SIDE */}
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          className="w-full lg:w-1/2 pt-16 lg:pt-0"
        >
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold leading-tight"
          >
            Asikuzamman <br /> Riyad
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 1 }}
            className="font-medium text-lg sm:text-xl mb-12"
          >
            <span className="text-sky-500 font-semibold">MERN Stack Developer</span> | Based in Bangladesh
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 mb-16"
          >
            <motion.a
              whileHover={{ scale: 1.08 }}
              href="#contact"
              className="bg-sky-500 dark:bg-sky-600 text-black font-bold py-3 px-6 rounded-lg shadow-xl"
            >
              Let's Talk <IoArrowForwardOutline className="ml-2 inline text-xl" />
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.08 }}
              href="#projects"
              className="border-2 border-white text-white py-3 px-6 rounded-lg"
            >
              My Work <IoArrowForwardOutline className="ml-2 inline" />
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.08 }}
              href="/Ashikuzzaman_Riyad_resume.pdf"
              download
              className="border-2 border-gray-500 text-white py-3 px-6 rounded-lg"
            >
              Download Resume <FaArrowDown className="ml-2 inline" />
            </motion.a>
          </motion.div>

          {/* Social icons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="flex space-x-6 text-2xl text-gray-500 dark:text-gray-300 border-t pt-8"
          >
            <motion.a whileHover={{ scale: 1.2 }} href="https://github.com/ashikuzzaman-riyad">
              <FaGithub />
            </motion.a>
            <motion.a whileHover={{ scale: 1.2 }} href="https://linkedin.com/in/ashikuzzaman-riyad">
              <FaLinkedinIn />
            </motion.a>
            <motion.a whileHover={{ scale: 1.2 }} href="#">
              <FaX />
            </motion.a>
          </motion.div>
        </motion.div>

        {/* RIGHT SIDE IMAGE WITH INFINITE FLOAT */}
        <motion.div
          initial={{ x: 60, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          className="w-full lg:w-1/2 flex justify-center lg:justify-end mt-12 lg:mt-0"
        >
          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="relative p-4 rounded-3xl bg-sky-200/40 dark:bg-sky-900/40 shadow-2xl"
          >
            <motion.img
              whileHover={{ scale: 1.05 }}
              src="https://i.ibb.co.com/JFQ3Wj5v/githube-Profile-removebg-preview.png"
              className="w-72 h-96 sm:w-80 sm:h-[450px] object-cover rounded-2xl"
            />
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
};

export default HomeSection;
