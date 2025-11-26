import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaBriefcase, FaGraduationCap, FaChevronDown, FaDownload,
  FaLinkedin, FaQuoteLeft, FaChevronLeft, FaChevronRight
} from 'react-icons/fa';
import { Section, Button } from '../common';
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';
import experienceData from '../../data/experience.json';
import personalData from '../../data/personal.json';

/**
 * Experience timeline item
 */
const ExperienceItem = ({ experience, index, isLast }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [ref, isVisible] = useIntersectionObserver({ threshold: 0.2 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
      animate={isVisible ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="relative pl-8 md:pl-0"
    >
      {/* Timeline line */}
      <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-0.5
        bg-gray-200 dark:bg-gray-700 transform md:-translate-x-1/2" />

      {/* Timeline dot */}
      <div className="absolute left-0 md:left-1/2 top-6 w-4 h-4
        bg-primary-500 rounded-full border-4 border-white dark:border-gray-900
        transform -translate-x-1/2 z-10" />

      {/* Content */}
      <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12 md:ml-auto'}`}>
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg
          border border-gray-100 dark:border-gray-700
          hover:shadow-xl transition-shadow duration-300">
          {/* Header */}
          <div className="flex items-start gap-4 mb-4">
            <img
              src={experience.logo}
              alt={experience.company}
              className="w-12 h-12 rounded-lg object-cover"
            />
            <div className="flex-grow">
              <h3 className="font-heading font-bold text-lg text-gray-900 dark:text-white">
                {experience.position}
              </h3>
              <p className="text-primary-600 dark:text-primary-400 font-medium">
                {experience.company}
              </p>
              <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                <span>{experience.startDate} - {experience.endDate}</span>
                <span>•</span>
                <span>{experience.location}</span>
              </div>
            </div>
            <span className={`px-2 py-1 text-xs font-medium rounded-full
              ${experience.type === 'Internship' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300' :
                'bg-green-100 text-green-700 dark:bg-green-900/50 dark:text-green-300'}`}>
              {experience.type}
            </span>
          </div>

          {/* Description */}
          <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
            {experience.description}
          </p>

          {/* Expandable achievements */}
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex items-center gap-2 text-sm font-medium
              text-primary-600 dark:text-primary-400 hover:underline"
          >
            {isExpanded ? 'Hide' : 'Show'} achievements
            <motion.span
              animate={{ rotate: isExpanded ? 180 : 0 }}
              transition={{ duration: 0.2 }}
            >
              <FaChevronDown className="w-3 h-3" />
            </motion.span>
          </button>

          <AnimatePresence>
            {isExpanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <ul className="mt-4 space-y-2">
                  {experience.achievements.map((achievement, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary-500 mt-2 flex-shrink-0" />
                      {achievement}
                    </li>
                  ))}
                </ul>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mt-4">
                  {experience.technologies.map((tech) => (
                    <span key={tech} className="px-2 py-1 text-xs rounded
                      bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400">
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
};

/**
 * Education section
 */
const Education = ({ education }) => {
  const [ref, isVisible] = useIntersectionObserver({ threshold: 0.2 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5 }}
      className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg
        border border-gray-100 dark:border-gray-700"
    >
      <div className="flex items-start gap-4 mb-4">
        <div className="w-12 h-12 rounded-lg bg-primary-100 dark:bg-primary-900/50
          flex items-center justify-center flex-shrink-0">
          <FaGraduationCap className="w-6 h-6 text-primary-600 dark:text-primary-400" />
        </div>
        <div>
          <h3 className="font-heading font-bold text-lg text-gray-900 dark:text-white">
            {education.degree}
          </h3>
          <p className="text-primary-600 dark:text-primary-400 font-medium">
            {education.institution}
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {education.startDate} - {education.endDate} • GPA: {education.gpa}
          </p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
            Achievements
          </h4>
          <ul className="space-y-1">
            {education.achievements.map((item, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400">
                <span className="w-1.5 h-1.5 rounded-full bg-primary-500 mt-2 flex-shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
            Relevant Courses
          </h4>
          <div className="flex flex-wrap gap-2">
            {education.relevantCourses.map((course) => (
              <span key={course} className="px-2 py-1 text-xs rounded
                bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400">
                {course}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

/**
 * Testimonials carousel
 */
const Testimonials = ({ testimonials }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <div className="relative">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
          className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg
            border border-gray-100 dark:border-gray-700"
        >
          <FaQuoteLeft className="text-primary-500 text-3xl mb-4" />
          <p className="text-gray-600 dark:text-gray-400 text-lg italic mb-6">
            "{testimonials[currentIndex].text}"
          </p>
          <div className="flex items-center gap-4">
            <img
              src={testimonials[currentIndex].image}
              alt={testimonials[currentIndex].name}
              className="w-12 h-12 rounded-full object-cover"
            />
            <div>
              <h4 className="font-semibold text-gray-900 dark:text-white">
                {testimonials[currentIndex].name}
              </h4>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {testimonials[currentIndex].title}
              </p>
            </div>
            <a
              href={testimonials[currentIndex].linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-auto text-primary-600 dark:text-primary-400 hover:text-primary-700"
            >
              <FaLinkedin className="w-5 h-5" />
            </a>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation */}
      <div className="flex items-center justify-center gap-4 mt-4">
        <button
          onClick={prev}
          className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700
            hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
          aria-label="Previous testimonial"
        >
          <FaChevronLeft className="w-4 h-4 text-gray-600 dark:text-gray-400" />
        </button>
        <div className="flex gap-2">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              className={`w-2 h-2 rounded-full transition-colors
                ${i === currentIndex
                  ? 'bg-primary-500'
                  : 'bg-gray-300 dark:bg-gray-600'}`}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>
        <button
          onClick={next}
          className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700
            hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
          aria-label="Next testimonial"
        >
          <FaChevronRight className="w-4 h-4 text-gray-600 dark:text-gray-400" />
        </button>
      </div>
    </div>
  );
};

/**
 * Experience section with timeline, education, and testimonials
 */
const Experience = () => {
  return (
    <Section
      id="experience"
      title="Experience & Education"
      subtitle="My professional journey and academic background"
    >
      <div className="space-y-16">
        {/* Experience timeline */}
        <div>
          <h3 className="text-2xl font-heading font-bold text-gray-900 dark:text-white
            text-center mb-8 flex items-center justify-center gap-2">
            <FaBriefcase className="text-primary-500" />
            Work Experience
          </h3>
          <div className="space-y-8">
            {experienceData.experiences.map((exp, index) => (
              <ExperienceItem
                key={exp.id}
                experience={exp}
                index={index}
                isLast={index === experienceData.experiences.length - 1}
              />
            ))}
          </div>
        </div>

        {/* Education */}
        <div>
          <h3 className="text-2xl font-heading font-bold text-gray-900 dark:text-white
            text-center mb-8 flex items-center justify-center gap-2">
            <FaGraduationCap className="text-primary-500" />
            Education
          </h3>
          {experienceData.education.map((edu) => (
            <Education key={edu.id} education={edu} />
          ))}
        </div>

        {/* Testimonials */}
        <div>
          <h3 className="text-2xl font-heading font-bold text-gray-900 dark:text-white
            text-center mb-8">
            What People Say
          </h3>
          <div className="max-w-2xl mx-auto">
            <Testimonials testimonials={experienceData.testimonials} />
          </div>
        </div>

        {/* Download resume button */}
        <div className="text-center">
          <Button
            href={process.env.PUBLIC_URL + personalData.resume}
            target="_blank"
            rel="noopener noreferrer"
            variant="primary"
            size="lg"
            icon={<FaDownload />}
          >
            Download Full Resume
          </Button>
        </div>
      </div>
    </Section>
  );
};

export default Experience;
