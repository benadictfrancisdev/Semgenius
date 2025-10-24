import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github as GitHub, Code } from 'lucide-react';

const Projects = ({ darkMode }) => {
  const [activeFilter, setActiveFilter] = useState('all');

  const filters = [
    { id: 'all', name: 'All' },
    { id: 'frontend', name: 'Frontend' },
    { id: 'backend', name: 'Backend' },
    { id: 'fullstack', name: 'Full Stack' },
    { id: 'mobile', name: 'Mobile App' }
  ];

  const projects = [
    {
      id: 1,
      title: "E-Commerce Platform",
      description: "A full-featured e-commerce platform with product catalog, shopping cart, user authentication, and payment processing.",
      image: "https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260",
      technologies: ["React", "Node.js", "Express", "MongoDB", "Redux", "Stripe API"],
      category: "fullstack",
      links: {
        demo: "https://example.com/ecommerce",
        code: "https://github.com/benadictfrancis/ecommerce"
      }
    },
    {
      id: 2,
      title: "Task Management App",
      description: "A collaborative task management application with real-time updates, task assignment, and progress tracking.",
      image: "https://images.pexels.com/photos/3243/pen-calendar-to-do-checklist.jpg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260",
      technologies: ["React", "Firebase", "Material UI", "Redux"],
      category: "frontend",
      links: {
        demo: "https://example.com/taskmanager",
        code: "https://github.com/benadictfrancis/taskmanager"
      }
    },
    {
      id: 3,
      title: "Blogging Platform API",
      description: "A RESTful API for a blogging platform with content management, user authentication, and analytics.",
      image: "https://images.pexels.com/photos/261763/pexels-photo-261763.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260",
      technologies: ["Node.js", "Express", "PostgreSQL", "JWT", "Swagger"],
      category: "backend",
      links: {
        demo: "https://api.example.com/docs",
        code: "https://github.com/benadictfrancis/blog-api"
      }
    },
    {
      id: 4,
      title: "Weather Forecast App",
      description: "A mobile application that provides real-time weather forecasts, alerts, and location-based weather information.",
      image: "https://images.pexels.com/photos/1118873/pexels-photo-1118873.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260",
      technologies: ["React Native", "Redux", "Weather API", "Geolocation"],
      category: "mobile",
      links: {
        demo: "https://example.com/weather-app",
        code: "https://github.com/benadictfrancis/weather-app"
      }
    },
    {
      id: 5,
      title: "Real Estate Listings Portal",
      description: "A comprehensive real estate platform with property listings, search functionality, and user profiles.",
      image: "https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260",
      technologies: ["React", "Node.js", "MongoDB", "Google Maps API", "AWS S3"],
      category: "fullstack",
      links: {
        demo: "https://example.com/realestate",
        code: "https://github.com/benadictfrancis/realestate"
      }
    },
    {
      id: 6,
      title: "Social Media Dashboard",
      description: "An analytics dashboard for social media accounts with data visualization and reporting features.",
      image: "https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260",
      technologies: ["React", "D3.js", "Tailwind CSS", "Social Media APIs"],
      category: "frontend",
      links: {
        demo: "https://example.com/social-dashboard",
        code: "https://github.com/benadictfrancis/social-dashboard"
      }
    }
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  return (
    <section 
      id="projects" 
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
          <h2 className="text-3xl md:text-4xl font-bold mb-4">My Projects</h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto mb-8"></div>
          <p className="text-lg max-w-3xl mx-auto text-gray-600 dark:text-gray-300">
            Here are some of the projects I've worked on. Each project demonstrates different skills
            and technologies from my stack.
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center mb-12 gap-2">
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                activeFilter === filter.id
                  ? darkMode 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-blue-600 text-white'
                  : darkMode 
                    ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {filter.name}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                whileHover={{ y: -10 }}
                className={`rounded-lg overflow-hidden shadow-lg transition-all ${
                  darkMode ? 'bg-gray-700' : 'bg-white'
                }`}
              >
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                  <p className={`mb-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    {project.description}
                  </p>
                  <div className="mb-4 flex flex-wrap gap-2">
                    {project.technologies.map((tech, index) => (
                      <span 
                        key={index} 
                        className={`text-xs px-2 py-1 rounded-full ${
                          darkMode 
                            ? 'bg-gray-600 text-gray-200' 
                            : 'bg-gray-100 text-gray-700'
                        }`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex space-x-3">
                    <a 
                      href={project.links.demo} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className={`flex items-center px-3 py-2 rounded text-sm font-medium ${
                        darkMode 
                          ? 'bg-blue-600 hover:bg-blue-700 text-white' 
                          : 'bg-blue-600 hover:bg-blue-700 text-white'
                      }`}
                    >
                      <ExternalLink size={16} className="mr-1" />
                      Live Demo
                    </a>
                    <a 
                      href={project.links.code} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className={`flex items-center px-3 py-2 rounded text-sm font-medium ${
                        darkMode 
                          ? 'bg-gray-600 hover:bg-gray-500 text-white' 
                          : 'bg-gray-200 hover:bg-gray-300 text-gray-800'
                      }`}
                    >
                      <GitHub size={16} className="mr-1" />
                      Code
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Projects;