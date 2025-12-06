import React from 'react';
import { Mail, Phone, MapPin, Github, Linkedin, Twitter, Send } from 'lucide-react';
import { motion } from "framer-motion";

const ContactSection = () => {
  const email = "riyadhossen696969@gmail.com";
  const phone = "01305634672";
  const location = "Jashore Bangladesh";
  const githubUrl = "https://github.com/ashikuzzaman-riyad";
  const linkedinUrl = "https://www.linkedin.com/in/ashikuzzaman-riyad";
  const twitterUrl = "https://twitter.com/ashikuzzaman-riyad";

  // Animation Variants
  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7 } }
  };

  const stagger = {
    show: {
      transition: {
        staggerChildren: 0.18
      }
    }
  };

  return (
    <motion.section
      id="contact"
      className="py-20 px-6"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      variants={fadeUp}
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Title */}
        <motion.div className="text-center mb-16" variants={fadeUp}>
          <p className="text-blue-400 font-medium tracking-wider uppercase text-sm mb-4">
            Contact
          </p>
          <h2 className="text-5xl md:text-7xl font-bold text-white">
            Let's{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-300">
              connect
            </span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* LEFT SIDE */}
          <motion.div className="space-y-12" variants={stagger}>
            
            {/* Email */}
            <motion.div
              className="flex items-center gap-5 group"
              variants={fadeUp}
              whileHover={{ x: 10 }}
            >
              <motion.div
                className="p-4 bg-blue-600/20 rounded-2xl backdrop-blur-sm border border-blue-500/30 
                           group-hover:bg-blue-600/40 transition-all duration-300"
                whileHover={{ scale: 1.15 }}
              >
                <Mail className="w-7 h-7 text-blue-300" />
              </motion.div>
              <div>
                <p className="text-gray-400 text-sm">Email me</p>
                <a href={`mailto:${email}`} className="text-xl text-white hover:text-blue-300 transition">
                  {email}
                </a>
              </div>
            </motion.div>

            {/* Phone */}
            <motion.div
              className="flex items-center gap-5 group"
              variants={fadeUp}
              whileHover={{ x: 10 }}
            >
              <motion.div
                className="p-4 bg-blue-600/20 rounded-2xl backdrop-blur-sm border border-blue-500/30 
                           group-hover:bg-blue-600/40 transition-all duration-300"
                whileHover={{ scale: 1.15 }}
              >
                <Phone className="w-7 h-7 text-blue-300" />
              </motion.div>
              <div>
                <p className="text-gray-400 text-sm">Call me</p>
                <a href={`tel:${phone}`} className="text-xl text-white hover:text-blue-300 transition">
                  {phone}
                </a>
              </div>
            </motion.div>

            {/* Location */}
            <motion.div
              className="flex items-center gap-5 group"
              variants={fadeUp}
              whileHover={{ x: 10 }}
            >
              <motion.div
                className="p-4 bg-blue-600/20 rounded-2xl backdrop-blur-sm border border-blue-500/30 
                           group-hover:bg-blue-600/40 transition-all duration-300"
                whileHover={{ scale: 1.15 }}
              >
                <MapPin className="w-7 h-7 text-blue-300" />
              </motion.div>
              <div>
                <p className="text-gray-400 text-sm">Location</p>
                <p className="text-xl text-white">{location}</p>
              </div>
            </motion.div>

            {/* Social Icons */}
            <motion.div variants={fadeUp}>
              <p className="text-gray-400 text-sm mb-6">Follow me</p>
              <div className="flex gap-4">
                {[{ url: githubUrl, Icon: Github },
                  { url: linkedinUrl, Icon: Linkedin },
                  { url: twitterUrl, Icon: Twitter }].map((item, i) => (
                  <motion.a
                    key={i}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 
                               hover:bg-blue-600 hover:border-blue-400 transition-all duration-300"
                    whileHover={{ scale: 1.2, rotate: 5 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <item.Icon className="w-6 h-6 text-white" />
                  </motion.a>
                ))}
              </div>
            </motion.div>

          </motion.div>

          {/* RIGHT SIDE — FORM */}
          <motion.div
            className="bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 p-8 lg:p-10 shadow-2xl"
            variants={fadeUp}
          >
            <form className="space-y-6">
              
              {/* Inputs */}
              <motion.div
                className="grid grid-cols-1 md:grid-cols-2 gap-6"
                variants={stagger}
              >
                {["Your name", "Your email"].map((placeholder, i) => (
                  <motion.div key={i} variants={fadeUp}>
                    <label className="block text-sm text-blue-300 mb-2">
                      {i === 0 ? "Name *" : "Email *"}
                    </label>
                    <motion.input
                      type={i === 0 ? "text" : "email"}
                      required
                      placeholder={placeholder}
                      className="w-full px-5 py-4 bg-white/10 border border-white/20 rounded-xl 
                                 text-white placeholder-gray-500 focus:outline-none focus:border-blue-400 
                                 focus:bg-white/15 transition-all duration-300"
                      whileFocus={{ scale: 1.02 }}
                    />
                  </motion.div>
                ))}
              </motion.div>

              {/* Phone and Subject */}
              <motion.div
                className="grid grid-cols-1 md:grid-cols-2 gap-6"
                variants={stagger}
              >
                <motion.div variants={fadeUp}>
                  <label className="block text-sm text-blue-300 mb-2">Phone</label>
                  <motion.input
                    type="tel"
                    placeholder="Your number"
                    className="w-full px-5 py-4 bg-white/10 border border-white/20 rounded-xl 
                               text-white placeholder-gray-500 focus:outline-none focus:border-blue-400 
                               focus:bg-white/15 transition-all duration-300"
                    whileFocus={{ scale: 1.02 }}
                  />
                </motion.div>

                <motion.div variants={fadeUp}>
                  <label className="block text-sm text-blue-300 mb-2">Subject *</label>
                  <motion.input
                    type="text"
                    required
                    placeholder="Your subject"
                    className="w-full px-5 py-4 bg-white/10 border border-white/20 rounded-xl 
                               text-white placeholder-gray-500 focus:outline-none focus:border-blue-400 
                               focus:bg-white/15 transition-all duration-300"
                    whileFocus={{ scale: 1.02 }}
                  />
                </motion.div>
              </motion.div>

              {/* Message */}
              <motion.div variants={fadeUp}>
                <label className="block text-sm text-blue-300 mb-2">Message</label>
                <motion.textarea
                  rows="6"
                  placeholder="Type your message here..."
                  className="w-full px-5 py-4 bg-white/10 border border-white/20 rounded-xl 
                             text-white placeholder-gray-500 focus:outline-none focus:border-blue-400 
                             focus:bg-white/15 transition-all duration-300 resize-none"
                  whileFocus={{ scale: 1.01 }}
                />
              </motion.div>

              {/* Button */}
              <motion.button
                type="submit"
                className="w-full md:w-auto px-10 py-5 bg-gradient-to-r from-blue-600 to-cyan-500 
                           text-white font-semibold rounded-full shadow-lg flex items-center justify-center gap-3 
                           mx-auto hover:shadow-blue-500/25 transition-all duration-300"
                whileHover={{ scale: 1.07, boxShadow: "0 0 25px rgba(0,150,255,0.4)" }}
                whileTap={{ scale: 0.95 }}
              >
                Submit
                <Send className="w-5 h-5" />
              </motion.button>

            </form>
          </motion.div>

        </div>
      </div>
    </motion.section>
  );
};

export default ContactSection;
