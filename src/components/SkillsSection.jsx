import React from "react";
import { motion } from "framer-motion";

const skills = [
  { name: "HTML", level: 95 },
  { name: "CSS / Tailwind CSS", level: 90 },
  { name: "JavaScript", level: 85 },
  { name: "React.js", level: 80 },
  { name: "Node.js", level: 75 },
  { name: "MongoDB", level: 70 },
  { name: "Firebase", level: 70 },
];

const SkillsSection = () => {
  return (
    <motion.section
      id="skills"
      className="py-20 px-6"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      {/* Section Header */}
      <motion.div
        className="max-w-7xl mx-auto text-center mb-16"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.8 }}
        viewport={{ once: true }}
      >
        <p className="text-blue-400 uppercase tracking-wider font-medium text-sm">Skills</p>
        <h2 className="text-5xl md:text-6xl font-bold text-white mt-4">
          My{" "}
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-300">
            Expertise
          </span>
        </h2>
      </motion.div>

      {/* Skills Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {skills.map((skill, index) => (
          <motion.div
            key={index}
            className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 
                       flex flex-col items-start gap-4 shadow-2xl"
            initial={{ opacity: 0, scale: 0.8, y: 30 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: index * 0.15, duration: 0.6 }}
            whileHover={{ scale: 1.08, transition: { duration: 0.3 } }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-semibold text-white">{skill.name}</h3>

            {/* Progress bar */}
            <div className="w-full bg-white/10 rounded-full h-3 overflow-hidden">
              <motion.div
                className="h-3 rounded-full bg-blue-500"
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.level}%` }}
                transition={{ duration: 1, delay: 0.3 }}
                viewport={{ once: true }}
              ></motion.div>
            </div>

            <p className="text-gray-300 text-sm mt-1">{skill.level}% Proficiency</p>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
};

export default SkillsSection;
