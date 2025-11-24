import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FaCode, FaServer, FaDatabase, FaCloud, FaBrain,
  FaReact, FaNodeJs, FaPython, FaDocker, FaGitAlt,
  FaAws, FaLinux, FaHtml5, FaCertificate, FaExternalLinkAlt
} from 'react-icons/fa';
import {
  SiNextdotjs, SiTypescript, SiTailwindcss, SiJavascript,
  SiDjango, SiFlask, SiExpress, SiFastapi,
  SiPostgresql, SiMongodb, SiRedis, SiMysql, SiPrisma,
  SiGithubactions, SiKubernetes,
  SiTensorflow, SiPytorch, SiPandas, SiNumpy, SiScikitlearn, SiOpencv
} from 'react-icons/si';
import { Section } from '../common';
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';
import { staggerContainer, staggerItem } from '../../utils/animations';
import skillsData from '../../data/skills.json';

// Icon mapping
const iconMap = {
  FaCode, FaServer, FaDatabase, FaCloud, FaBrain,
  FaReact, FaNodeJs, FaPython, FaDocker, FaGitAlt,
  FaAws, FaLinux, FaHtml5,
  SiNextdotjs, SiTypescript, SiTailwindcss, SiJavascript,
  SiDjango, SiFlask, SiExpress, SiFastapi,
  SiPostgresql, SiMongodb, SiRedis, SiMysql, SiPrisma,
  SiGithubactions, SiKubernetes,
  SiTensorflow, SiPytorch, SiPandas, SiNumpy, SiScikitlearn, SiOpencv
};

/**
 * Skill bar component with animation
 */
const SkillBar = ({ skill, isVisible, delay = 0 }) => {
  const Icon = iconMap[skill.icon];

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          {Icon && <Icon className="w-4 h-4 text-primary-600 dark:text-primary-400" />}
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
            {skill.name}
          </span>
        </div>
        <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
          {skill.level}%
        </span>
      </div>
      <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={isVisible ? { width: `${skill.level}%` } : { width: 0 }}
          transition={{ duration: 1, delay, ease: 'easeOut' }}
          className="h-full bg-gradient-to-r from-primary-500 to-accent-500 rounded-full"
        />
      </div>
    </div>
  );
};

/**
 * Skill category card
 */
const SkillCategory = ({ category, index }) => {
  const [ref, isVisible] = useIntersectionObserver({ threshold: 0.2 });
  const Icon = iconMap[category.icon];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg
        border border-gray-100 dark:border-gray-700
        hover:shadow-xl transition-shadow duration-300"
    >
      {/* Category header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-lg bg-primary-100 dark:bg-primary-900/50
          flex items-center justify-center">
          {Icon && <Icon className="w-5 h-5 text-primary-600 dark:text-primary-400" />}
        </div>
        <h3 className="font-heading font-bold text-lg text-gray-900 dark:text-white">
          {category.name}
        </h3>
      </div>

      {/* Skills */}
      <div className="space-y-4">
        {category.skills.map((skill, skillIndex) => (
          <SkillBar
            key={skill.name}
            skill={skill}
            isVisible={isVisible}
            delay={0.2 + skillIndex * 0.1}
          />
        ))}
      </div>
    </motion.div>
  );
};

/**
 * Certification card
 */
const CertificationCard = ({ cert, index }) => {
  const Icon = iconMap[cert.icon];

  return (
    <motion.a
      href={cert.credentialUrl}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.1 }}
      className="group flex items-center gap-4 p-4 bg-white dark:bg-gray-800 rounded-xl
        border border-gray-100 dark:border-gray-700
        hover:shadow-lg hover:border-primary-500 dark:hover:border-primary-400
        transition-all duration-300"
    >
      <div className="w-12 h-12 rounded-lg bg-gray-100 dark:bg-gray-700
        flex items-center justify-center flex-shrink-0
        group-hover:bg-primary-100 dark:group-hover:bg-primary-900/50 transition-colors">
        {Icon && <Icon className="w-6 h-6 text-gray-600 dark:text-gray-400
          group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors" />}
      </div>
      <div className="flex-grow">
        <h4 className="font-semibold text-gray-900 dark:text-white text-sm mb-1">
          {cert.name}
        </h4>
        <p className="text-xs text-gray-500 dark:text-gray-400">
          {cert.issuer} • {cert.date}
        </p>
      </div>
      <FaExternalLinkAlt className="w-4 h-4 text-gray-400 group-hover:text-primary-500
        transition-colors flex-shrink-0" />
    </motion.a>
  );
};

/**
 * Skills section with categorized tech stack and certifications
 */
const Skills = () => {
  const [ref, isVisible] = useIntersectionObserver({ threshold: 0.1 });

  return (
    <Section
      id="skills"
      title="Skills & Expertise"
      subtitle="Technologies and tools I work with"
      dark
    >
      <div ref={ref} className="space-y-12">
        {/* Skills grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isVisible ? 'visible' : 'hidden'}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {skillsData.categories.map((category, index) => (
            <SkillCategory key={category.name} category={category} index={index} />
          ))}
        </motion.div>

        {/* Certifications */}
        <div>
          <h3 className="text-2xl font-heading font-bold text-gray-900 dark:text-white
            text-center mb-8 flex items-center justify-center gap-2">
            <FaCertificate className="text-primary-500" />
            Certifications
          </h3>
          <div className="grid md:grid-cols-3 gap-4">
            {skillsData.certifications.map((cert, index) => (
              <CertificationCard key={cert.name} cert={cert} index={index} />
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
};

export default Skills;
