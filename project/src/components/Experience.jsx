import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin } from 'lucide-react';

const Experience = ({ darkMode }) => {
  const experiences = [
    {
      title: "Senior Full Stack Developer",
      company: "Tech Innovations Inc.",
      location: "San Francisco, CA",
      period: "2022 - Present",
      description: [
        "Lead development of a high-traffic e-commerce platform serving over 500,000 monthly users",
        "Implemented microservices architecture that improved system scalability by 40%",
        "Mentored junior developers and conducted code reviews to maintain code quality",
        "Optimized database queries resulting in a 30% reduction in page load times"
      ],
      technologies: ["React", "Node.js", "MongoDB", "AWS", "Docker"]
    },
    {
      title: "Full Stack Developer",
      company: "Digital Solutions LLC",
      location: "Boston, MA",
      period: "2019 - 2022",
      description: [
        "Developed and maintained multiple client web applications with React frontend and Node.js backend",
        "Built RESTful APIs and integrated third-party services into applications",
        "Collaborated with UX/UI designers to implement responsive and accessible interfaces",
        "Participated in agile development processes including sprint planning and retrospectives"
      ],
      technologies: ["React", "Express.js", "PostgreSQL", "Redux", "GitLab CI/CD"]
    },
    {
      title: "Frontend Developer",
      company: "WebCraft Studio",
      location: "Remote",
      period: "2017 - 2019",
      description: [
        "Created responsive web interfaces for clients across various industries",
        "Converted design mockups into functional web pages using HTML, CSS, and JavaScript",
        "Implemented state management using Redux and Context API",
        "Collaborated with backend developers to integrate frontend with API endpoints"
      ],
      technologies: ["JavaScript", "React", "HTML5/CSS3", "SASS", "Webpack"]
    },
    {
      title: "Web Development Intern",
      company: "StartUp Hub",
      location: "New York, NY",
      period: "2016 - 2017",
      description: [
        "Assisted in developing and maintaining company websites",
        "Learned frontend development technologies on the job",
        "Fixed bugs and implemented minor features under supervision",
        "Participated in team meetings and brainstorming sessions"
      ],
      technologies: ["HTML", "CSS", "JavaScript", "jQuery", "PHP"]
    }
  ];

  const educations = [
    {
      degree: "Master of Science in Computer Science",
      institution: "Stanford University",
      location: "Stanford, CA",
      period: "2015 - 2017",
      description: "Specialized in Web Technologies and Cloud Computing. Completed thesis on scalable web architectures."
    },
    {
      degree: "Bachelor of Science in Information Technology",
      institution: "Massachusetts Institute of Technology",
      location: "Cambridge, MA",
      period: "2011 - 2015",
      description: "Graduated with honors. Participated in multiple hackathons and web development competitions."
    }
  ];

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

  return (
    <section 
      id="experience" 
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
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Experience & Education</h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto mb-8"></div>
          <p className="text-lg max-w-3xl mx-auto text-gray-600 dark:text-gray-300">
            My professional journey and educational background that have shaped my expertise in full stack development.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <h3 className={`text-2xl font-bold mb-8 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`}>Work Experience</h3>
            
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="space-y-8"
            >
              {experiences.map((experience, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className={`relative p-6 rounded-lg ${
                    darkMode ? 'bg-gray-800' : 'bg-white shadow-md'
                  }`}
                >
                  {/* Timeline connector */}
                  {index < experiences.length - 1 && (
                    <div className={`absolute left-6 top-full w-0.5 h-8 -translate-x-1/2 ${
                      darkMode ? 'bg-gray-700' : 'bg-gray-200'
                    }`}></div>
                  )}
                  
                  <div className="flex flex-col md:flex-row md:items-start gap-4">
                    <div className="md:w-1/3">
                      <h4 className="text-xl font-semibold">{experience.title}</h4>
                      <p className={`font-medium ${darkMode ? 'text-blue-400' : 'text-blue-600'}`}>{experience.company}</p>
                      <div className="flex items-center mt-2 text-sm text-gray-500 dark:text-gray-400">
                        <Calendar size={14} className="mr-1" />
                        <span>{experience.period}</span>
                      </div>
                      <div className="flex items-center mt-1 text-sm text-gray-500 dark:text-gray-400">
                        <MapPin size={14} className="mr-1" />
                        <span>{experience.location}</span>
                      </div>
                    </div>
                    
                    <div className="md:w-2/3">
                      <ul className="space-y-2 mb-4">
                        {experience.description.map((item, i) => (
                          <li key={i} className="flex items-start">
                            <span className={`inline-block w-1.5 h-1.5 rounded-full mt-1.5 mr-2 ${
                              darkMode ? 'bg-blue-400' : 'bg-blue-600'
                            }`}></span>
                            <span className={darkMode ? 'text-gray-300' : 'text-gray-700'}>{item}</span>
                          </li>
                        ))}
                      </ul>
                      
                      <div className="flex flex-wrap gap-2 mt-3">
                        {experience.technologies.map((tech, i) => (
                          <span 
                            key={i}
                            className={`text-xs px-2 py-1 rounded-full ${
                              darkMode 
                                ? 'bg-gray-700 text-gray-300' 
                                : 'bg-gray-100 text-gray-800'
                            }`}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          <div>
            <h3 className={`text-2xl font-bold mb-8 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`}>Education</h3>
            
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="space-y-8"
            >
              {educations.map((education, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className={`p-6 rounded-lg ${
                    darkMode ? 'bg-gray-800' : 'bg-white shadow-md'
                  }`}
                >
                  <h4 className="text-xl font-semibold">{education.degree}</h4>
                  <p className={`font-medium ${darkMode ? 'text-blue-400' : 'text-blue-600'}`}>{education.institution}</p>
                  
                  <div className="flex items-center mt-2 text-sm text-gray-500 dark:text-gray-400">
                    <Calendar size={14} className="mr-1" />
                    <span>{education.period}</span>
                  </div>
                  
                  <div className="flex items-center mt-1 text-sm text-gray-500 dark:text-gray-400">
                    <MapPin size={14} className="mr-1" />
                    <span>{education.location}</span>
                  </div>
                  
                  <p className={`mt-4 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    {education.description}
                  </p>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className={`p-6 rounded-lg mt-8 ${
                darkMode ? 'bg-gray-800' : 'bg-white shadow-md'
              }`}
            >
              <h3 className="text-xl font-bold mb-4">Certifications</h3>
              <ul className="space-y-3">
                {[
                  "AWS Certified Developer - Associate",
                  "MongoDB Certified Developer",
                  "Google Cloud Professional Developer",
                  "React.js Certification",
                  "Agile and Scrum Master Certification"
                ].map((cert, index) => (
                  <li key={index} className="flex items-start">
                    <span className={`inline-block w-1.5 h-1.5 rounded-full mt-1.5 mr-2 ${
                      darkMode ? 'bg-blue-400' : 'bg-blue-600'
                    }`}></span>
                    <span className={darkMode ? 'text-gray-300' : 'text-gray-700'}>{cert}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;