import React from 'react';
import { motion } from 'framer-motion';
import { Github as GitHub, Linkedin, Mail, Download, ChevronDown } from 'lucide-react';

const Hero = ({ darkMode }) => {
  return (
    <section 
      id="home" 
      className={`min-h-screen pt-20 flex flex-col justify-center ${
        darkMode ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-900'
      }`}
    >
      <div className="container mx-auto px-4 py-16 md:py-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="order-2 md:order-1"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
              <span className="block">Hi, I'm</span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                Benadict Francis
              </span>
            </h1>
            <h2 className="text-xl md:text-2xl mb-6 text-gray-600 dark:text-gray-300">
              Full Stack Developer
            </h2>
            <p className="text-lg mb-8 max-w-lg text-gray-600 dark:text-gray-300">
              I build modern, responsive web applications with a focus on user experience,
              performance, and clean code. Passionate about creating elegant solutions to complex problems.
            </p>
            
            <div className="flex flex-wrap gap-4 mb-8">
              <a 
                href="#contact" 
                className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors duration-300"
              >
                Contact Me
              </a>
              <a 
                href="file:///C:/Users/benad/Downloads/BenadictResume-2.pdf" 
                target="_blank" 
                rel="noopener noreferrer"
                className={`px-6 py-3 rounded-lg font-medium flex items-center gap-2 transition-colors duration-300 ${
                  darkMode 
                    ? 'bg-gray-800 hover:bg-gray-700 text-white' 
                    : 'bg-white hover:bg-gray-100 text-gray-800 border border-gray-300'
                }`}
              >
                <Download size={18} /> Resume
              </a>
            </div>

            <div className="flex space-x-4">
              <a 
                href="https://github.com/benadictfrancisdev" 
                target="_blank" 
                rel="noopener noreferrer"
                className={`p-3 rounded-full transition-colors ${
                  darkMode 
                    ? 'bg-gray-800 hover:bg-gray-700 text-white' 
                    : 'bg-white hover:bg-gray-100 text-gray-800 border border-gray-300'
                }`}
                aria-label="GitHub"
              >
                <GitHub size={20} />
              </a>
              <a 
                href="https://linkedin.com/in/benadictfrancis" 
                target="_blank" 
                rel="noopener noreferrer"
                className={`p-3 rounded-full transition-colors ${
                  darkMode 
                    ? 'bg-gray-800 hover:bg-gray-700 text-white' 
                    : 'bg-white hover:bg-gray-100 text-gray-800 border border-gray-300'
                }`}
                aria-label="https://www.linkedin.com/in/benadict-francis-d-5959a7313?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
              >
                <Linkedin size={20} />
              </a>
              <a 
                href="mailto:benadictfrancis.dev@gmail.com" 
                className={`p-3 rounded-full transition-colors ${
                  darkMode 
                    ? 'bg-gray-800 hover:bg-gray-700 text-white' 
                    : 'bg-white hover:bg-gray-100 text-gray-800 border border-gray-300'
                }`}
                aria-label="Email"
              >
                <Mail size={20} />
              </a>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="order-1 md:order-2 flex justify-center"
          >
            <div className="relative">
              <div className={`w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 ${
                darkMode ? 'border-blue-600' : 'border-blue-500'
              }`}>
                <img 
                  src="/img.francis.jpg"
                  alt="Benadict Francis" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className={`absolute inset-0 rounded-full shadow-lg ${
                darkMode ? 'shadow-blue-500/20' : 'shadow-blue-500/20'
              }`}></div>
            </div>
          </motion.div>
        </div>
        
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="absolute bottom-8 left-0 right-0 flex justify-center"
        >
          <a 
            href="#about" 
            className={`animate-bounce p-2 rounded-full ${
              darkMode ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-blue-600'
            }`}
            aria-label="Scroll to About section"
          >
            <ChevronDown size={24} />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;