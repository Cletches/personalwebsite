import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaTrophy, FaBriefcase, FaUsers, FaFileAlt, FaQuoteLeft, FaGraduationCap, FaCode } from 'react-icons/fa';
import { Section } from '../common';
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';
import { staggerContainer, staggerItem, fadeInLeft, fadeInRight } from '../../utils/animations';
import personalData from '../../data/personal.json';

// Icon mapping for highlights
const iconMap = {
  FaTrophy: FaTrophy,
  FaBriefcase: FaBriefcase,
  FaUsers: FaUsers,
  FaFileAlt: FaFileAlt,
  FaGraduationCap: FaGraduationCap,
  FaCode: FaCode,
};

/**
 * About section with bio, timeline, and highlights
 */
const About = () => {
  const [currentFactIndex, setCurrentFactIndex] = useState(0);
  const [ref, isVisible] = useIntersectionObserver({ threshold: 0.2 });

  // Rotate fun facts
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentFactIndex((prev) =>
        (prev + 1) % personalData.funFacts.length
      );
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <Section
      id="about"
      title="About Me"
      subtitle="Get to know more about my journey and what drives me"
      dark
    >
      <div ref={ref} className="grid lg:grid-cols-2 gap-12 items-start">
        {/* Bio section */}
        <motion.div
          initial="hidden"
          animate={isVisible ? 'visible' : 'hidden'}
          variants={fadeInLeft}
          className="space-y-6"
        >
          {/* Bio text */}
          <div className="prose dark:prose-invert max-w-none">
            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
              {personalData.bio.long.split('\n\n').map((paragraph, i) => (
                <span key={i}>
                  {paragraph}
                  {i < personalData.bio.long.split('\n\n').length - 1 && <><br /><br /></>}
                </span>
              ))}
            </p>
          </div>

          {/* Mission statement */}
          <div className="bg-white dark:bg-gray-700/50 rounded-xl p-6 border-l-4 border-primary-500">
            <FaQuoteLeft className="text-primary-500 text-2xl mb-3" />
            <p className="text-gray-700 dark:text-gray-300 italic">
              {personalData.bio.mission}
            </p>
          </div>

          {/* Fun fact */}
          <div className="bg-gradient-to-r from-primary-500 to-accent-500 rounded-xl p-6 text-white">
            <h4 className="font-heading font-semibold mb-2">Fun Fact</h4>
            <motion.p
              key={currentFactIndex}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="text-white/90"
            >
              {personalData.funFacts[currentFactIndex]}
            </motion.p>
          </div>
        </motion.div>

        {/* Timeline and highlights */}
        <motion.div
          initial="hidden"
          animate={isVisible ? 'visible' : 'hidden'}
          variants={fadeInRight}
          className="space-y-8"
        >
          {/* Highlights grid */}
          <motion.div
            variants={staggerContainer}
            className="grid grid-cols-2 gap-4"
          >
            {personalData.highlights.map((highlight, index) => {
              const Icon = iconMap[highlight.icon];
              return (
                <motion.div
                  key={index}
                  variants={staggerItem}
                  className="bg-white dark:bg-gray-700/50 rounded-xl p-4 text-center
                    hover:shadow-lg transition-shadow duration-300
                    border border-gray-100 dark:border-gray-600"
                >
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full
                    bg-primary-100 dark:bg-primary-900/50 text-primary-600 dark:text-primary-400 mb-3">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h4 className="font-heading font-semibold text-gray-900 dark:text-white text-sm mb-1">
                    {highlight.title}
                  </h4>
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    {highlight.description}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Timeline */}
          <div className="bg-white dark:bg-gray-700/50 rounded-xl p-6 border border-gray-100 dark:border-gray-600">
            <h3 className="font-heading font-bold text-xl text-gray-900 dark:text-white mb-6">
              My Journey
            </h3>
            <div className="space-y-4">
              {personalData.timeline.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  animate={isVisible ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: index * 0.1 }}
                  className="flex gap-4"
                >
                  <div className="flex flex-col items-center">
                    <div className="w-3 h-3 rounded-full bg-primary-500" />
                    {index < personalData.timeline.length - 1 && (
                      <div className="w-0.5 h-full bg-gray-200 dark:bg-gray-600" />
                    )}
                  </div>
                  <div className="pb-4">
                    <span className="text-sm font-semibold text-primary-600 dark:text-primary-400">
                      {item.year}
                    </span>
                    <h4 className="font-heading font-semibold text-gray-900 dark:text-white">
                      {item.title}
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </Section>
  );
};

export default About;
