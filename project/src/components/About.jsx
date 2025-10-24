import React from 'react';
import { motion } from 'framer-motion';
import { Code, Monitor, Server, User } from 'lucide-react';

const About = ({ darkMode }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 }
    }
  };

  const cards = [
    {
      title: "Frontend Development",
      description: "Creating responsive and intuitive user interfaces with modern JavaScript frameworks.",
      icon: <Monitor className={darkMode ? "text-blue-400" : "text-blue-500"} />
    },
    {
      title: "Backend Development",
      description: "Building robust APIs and services to power applications with performance and security in mind.",
      icon: <Server className={darkMode ? "text-purple-400" : "text-purple-500"} />
    },
    {
      title: "Full Stack Solutions",
      description: "Developing end-to-end applications from database design to user interface implementation.",
      icon: <Code className={darkMode ? "text-green-400" : "text-green-500"} />
    },
    {
      title: "User-Centered Design",
      description: "Focusing on creating products that provide meaningful experiences for users.",
      icon: <User className={darkMode ? "text-orange-400" : "text-orange-500"} />
    }
  ];

  return (
    <section 
      id="about" 
      className={`py-20 ${
        darkMode ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'
      }`}
    >
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">About Me</h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto mb-8"></div>
          <p className="text-lg max-w-3xl mx-auto mb-8 text-gray-600 dark:text-gray-300">
            I'm a passionate Full Stack Developer with a strong focus on creating efficient, 
            scalable, and user-friendly web applications. With expertise in both frontend and 
            backend technologies, I enjoy turning complex problems into simple, beautiful, and 
            intuitive solutions.
          </p>
          <p className="text-lg max-w-3xl mx-auto text-gray-600 dark:text-gray-300">
            When I'm not coding, you can find me exploring new technologies, contributing to open-source 
            projects, or sharing my knowledge through technical writing. I believe in continuous learning 
            and staying updated with the latest industry trends.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {cards.map((card, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className={`p-6 rounded-lg transition-shadow ${
                darkMode 
                  ? 'bg-gray-700 hover:shadow-xl hover:shadow-blue-900/10' 
                  : 'bg-gray-50 hover:shadow-xl hover:shadow-gray-200'
              }`}
            >
              <div className="w-12 h-12 flex items-center justify-center mb-4">
                {card.icon}
              </div>
              <h3 className="text-xl font-semibold mb-2">{card.title}</h3>
              <p className={`${
                darkMode ? 'text-gray-300' : 'text-gray-600'
              }`}>
                {card.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default About;