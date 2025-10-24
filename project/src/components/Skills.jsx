import React from 'react';
import { motion } from 'framer-motion';

const Skills = ({ darkMode }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.4 }
    }
  };

  const skillCategories = [
    {
      title: "Frontend",
      skills: [
        { name: "React", level: 90 },
        { name: "JavaScript", level: 92 },
        { name: "TypeScript", level: 85 },
        { name: "HTML5", level: 95 },
        { name: "CSS3/SCSS", level: 90 },
        { name: "Tailwind CSS", level: 88 },
        { name: "Redux", level: 85 },
        { name: "Next.js", level: 82 }
      ]
    },
    {
      title: "Backend",
      skills: [
        { name: "Node.js", level: 88 },
        { name: "Express", level: 86 },
        { name: "Python", level: 80 },
        { name: "Django", level: 75 },
        { name: "Java", level: 78 },
        { name: "Spring Boot", level: 75 },
        { name: "RESTful APIs", level: 90 },
        { name: "GraphQL", level: 80 }
      ]
    },
    {
      title: "Database",
      skills: [
        { name: "MongoDB", level: 85 },
        { name: "PostgreSQL", level: 82 },
        { name: "MySQL", level: 80 },
        { name: "Firebase", level: 85 },
        { name: "Redis", level: 75 },
        { name: "ORM/ODM", level: 85 }
      ]
    },
    {
      title: "DevOps & Tools",
      skills: [
        { name: "Git", level: 90 },
        { name: "Docker", level: 82 },
        { name: "AWS", level: 80 },
        { name: "CI/CD", level: 80 },
        { name: "Jest", level: 85 },
        { name: "Cypress", level: 80 },
        { name: "Webpack", level: 78 },
        { name: "Agile/Scrum", level: 85 }
      ]
    }
  ];

  const SkillBar = ({ name, level, darkMode }) => (
    <div className="mb-4">
      <div className="flex justify-between mb-1">
        <span className={darkMode ? "text-gray-300" : "text-gray-700"}>{name}</span>
        <span className={darkMode ? "text-gray-400" : "text-gray-500"}>{level}%</span>
      </div>
      <div className={`w-full h-2 rounded-full ${darkMode ? 'bg-gray-700' : 'bg-gray-200'}`}>
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
          className={`h-full rounded-full bg-gradient-to-r ${
            darkMode 
              ? 'from-blue-500 to-purple-500' 
              : 'from-blue-600 to-purple-600'
          }`}
        ></motion.div>
      </div>
    </div>
  );

  return (
    <section 
      id="skills" 
      className={`py-20 ${
        darkMode ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-900'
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
          <h2 className="text-3xl md:text-4xl font-bold mb-4">My Skills</h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto mb-8"></div>
          <p className="text-lg max-w-3xl mx-auto text-gray-600 dark:text-gray-300">
            I've developed a diverse skill set over the years, focusing on both frontend and backend technologies.
            Here's a comprehensive overview of my technical expertise:
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className={`p-6 rounded-lg ${
                darkMode ? 'bg-gray-800' : 'bg-white shadow-md'
              }`}
            >
              <h3 className="text-xl font-semibold mb-4 text-blue-600 dark:text-blue-400">{category.title}</h3>
              <div>
                {category.skills.map((skill, skillIndex) => (
                  <SkillBar 
                    key={skillIndex} 
                    name={skill.name} 
                    level={skill.level} 
                    darkMode={darkMode}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;