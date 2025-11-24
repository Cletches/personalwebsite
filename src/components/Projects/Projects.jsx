import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaStar, FaTimes } from 'react-icons/fa';
import { Section, Modal, Button } from '../common';
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';
import { staggerContainer, staggerItem } from '../../utils/animations';
import projectsData from '../../data/projects.json';

/**
 * Project card component
 */
const ProjectCard = ({ project, onClick }) => {
  const [ref, isVisible] = useIntersectionObserver({ threshold: 0.1 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5 }}
      className="group bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg
        hover:shadow-2xl transition-all duration-300 cursor-pointer
        border border-gray-100 dark:border-gray-700"
      onClick={onClick}
    >
      {/* Image */}
      <div className="relative overflow-hidden aspect-video">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-500
            group-hover:scale-110"
          loading="lazy"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent
          opacity-0 group-hover:opacity-100 transition-opacity duration-300
          flex items-end p-4">
          <div className="flex gap-3">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-white/20 backdrop-blur-sm rounded-lg text-white
                  hover:bg-white/30 transition-colors"
                onClick={(e) => e.stopPropagation()}
                aria-label="View GitHub repository"
              >
                <FaGithub className="w-5 h-5" />
              </a>
            )}
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-white/20 backdrop-blur-sm rounded-lg text-white
                  hover:bg-white/30 transition-colors"
                onClick={(e) => e.stopPropagation()}
                aria-label="View live demo"
              >
                <FaExternalLinkAlt className="w-5 h-5" />
              </a>
            )}
          </div>
        </div>

        {/* Featured badge */}
        {project.featured && (
          <div className="absolute top-3 left-3 flex items-center gap-1 px-2 py-1
            bg-yellow-500 text-white text-xs font-medium rounded-full">
            <FaStar className="w-3 h-3" />
            Featured
          </div>
        )}

        {/* Status badge */}
        <div className={`absolute top-3 right-3 px-2 py-1 text-xs font-medium rounded-full
          ${project.status === 'Completed' ? 'bg-green-500 text-white' :
            project.status === 'In Progress' ? 'bg-yellow-500 text-white' :
            'bg-blue-500 text-white'}`}>
          {project.status}
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="font-heading font-bold text-lg text-gray-900 dark:text-white mb-2
          group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
          {project.title}
        </h3>
        <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">
          {project.description}
        </p>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-2">
          {project.technologies.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="px-2 py-1 text-xs font-medium rounded-md
                bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 4 && (
            <span className="px-2 py-1 text-xs font-medium rounded-md
              bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300">
              +{project.technologies.length - 4}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
};

/**
 * Project modal for detailed view
 */
const ProjectModal = ({ project, isOpen, onClose }) => {
  if (!project) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="lg">
      <div className="space-y-6">
        {/* Image */}
        <div className="relative aspect-video rounded-lg overflow-hidden">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Header */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-sm text-primary-600 dark:text-primary-400 font-medium">
              {project.category}
            </span>
            <span className="text-gray-400">•</span>
            <span className="text-sm text-gray-500 dark:text-gray-400">
              {project.year}
            </span>
          </div>
          <h3 className="text-2xl font-heading font-bold text-gray-900 dark:text-white">
            {project.title}
          </h3>
        </div>

        {/* Description */}
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
          {project.longDescription}
        </p>

        {/* Tech stack */}
        <div>
          <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">
            Technologies Used
          </h4>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1.5 text-sm font-medium rounded-lg
                  bg-primary-100 dark:bg-primary-900/50
                  text-primary-700 dark:text-primary-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-4 pt-4 border-t border-gray-200 dark:border-gray-700">
          {project.github && (
            <Button
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              variant="outline"
              icon={<FaGithub />}
            >
              View Code
            </Button>
          )}
          {project.demo && (
            <Button
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
              icon={<FaExternalLinkAlt />}
            >
              Live Demo
            </Button>
          )}
        </div>
      </div>
    </Modal>
  );
};

/**
 * Projects section with filterable portfolio
 */
const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') {
      return projectsData.projects;
    }
    return projectsData.projects.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  const featuredProjects = projectsData.projects.filter((p) => p.featured);

  return (
    <Section
      id="projects"
      title="Projects"
      subtitle="A selection of my work spanning web development, AI, and fintech"
    >
      {/* Category filters */}
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        {projectsData.categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 rounded-lg font-medium text-sm transition-all duration-200
              ${selectedCategory === category
                ? 'bg-primary-600 text-white shadow-md'
                : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Projects grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedCategory}
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onClick={() => setSelectedProject(project)}
            />
          ))}
        </motion.div>
      </AnimatePresence>

      {/* Empty state */}
      {filteredProjects.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 dark:text-gray-400">
            No projects found in this category.
          </p>
        </div>
      )}

      {/* Project modal */}
      <ProjectModal
        project={selectedProject}
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </Section>
  );
};

export default Projects;
