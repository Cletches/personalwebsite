import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaInstagram, FaArrowDown, FaDownload } from 'react-icons/fa';
import { useTypingEffect } from '../../hooks/useTypingEffect';
import { useParallax } from '../../hooks/useScrollPosition';
import { Button } from '../common';
import { scrollToElement } from '../../utils/helpers';
import personalData from '../../data/personal.json';

/**
 * Hero section with animated typing effect and parallax background
 */
const Hero = () => {
  const titles = [
    'Software Engineer',
    'Tech Entrepreneur',
    'AI Enthusiast',
    'Problem Solver',
  ];

  const { displayText } = useTypingEffect(titles, {
    typingSpeed: 100,
    deletingSpeed: 50,
    pauseDuration: 2000,
  });

  const parallaxOffset = useParallax(0.3);

  const socialLinks = [
    { icon: FaGithub, url: personalData.social.github, label: 'GitHub' },
    { icon: FaLinkedin, url: personalData.social.linkedin, label: 'LinkedIn' },
    { icon: FaInstagram, url: personalData.social.instagram, label: 'Instagram' },
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Animated background */}
      <div
        className="absolute inset-0 bg-gradient-to-br from-primary-50 via-white to-accent-50
          dark:from-gray-900 dark:via-gray-800 dark:to-primary-950"
        style={{ transform: `translateY(${parallaxOffset}px)` }}
      >
        {/* Decorative elements */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary-200 dark:bg-primary-900 rounded-full mix-blend-multiply dark:mix-blend-soft-light filter blur-xl opacity-70 animate-float" />
        <div className="absolute top-40 right-10 w-72 h-72 bg-accent-200 dark:bg-accent-900 rounded-full mix-blend-multiply dark:mix-blend-soft-light filter blur-xl opacity-70 animate-float animation-delay-2000" />
        <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-purple-200 dark:bg-purple-900 rounded-full mix-blend-multiply dark:mix-blend-soft-light filter blur-xl opacity-70 animate-float animation-delay-4000" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Avatar */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <div className="relative inline-block">
            <img
              src={process.env.PUBLIC_URL + personalData.avatar}
              alt={personalData.name}
              className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover border-4 border-white dark:border-gray-800 shadow-2xl"
            />
            <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-500 rounded-full border-4 border-white dark:border-gray-800" />
          </div>
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold text-gray-900 dark:text-white mb-4"
        >
          {personalData.name}
        </motion.h1>

        {/* Typing effect title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="h-12 md:h-14 mb-6"
        >
          <span className="text-2xl md:text-3xl lg:text-4xl font-heading text-primary-600 dark:text-primary-400">
            {displayText}
            <span className="animate-pulse">|</span>
          </span>
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-8"
        >
          {personalData.tagline}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
        >
          <Button
            variant="primary"
            size="lg"
            onClick={() => scrollToElement('projects')}
          >
            View Projects
          </Button>
          <Button
            variant="outline"
            size="lg"
            onClick={() => scrollToElement('contact')}
          >
            Get in Touch
          </Button>
          <Button
            variant="secondary"
            size="lg"
            href={process.env.PUBLIC_URL + personalData.resume}
            icon={<FaDownload />}
            target="_blank"
            rel="noopener noreferrer"
          >
            Resume
          </Button>
        </motion.div>

        {/* Social links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="flex items-center justify-center gap-6 mb-16"
        >
          {socialLinks.map(({ icon: Icon, url, label }) => (
            <motion.a
              key={label}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
              whileHover={{ scale: 1.2, y: -2 }}
              whileTap={{ scale: 0.9 }}
              aria-label={label}
            >
              <Icon className="w-6 h-6" />
            </motion.a>
          ))}
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <motion.button
            onClick={() => scrollToElement('about')}
            className="text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            aria-label="Scroll to about section"
          >
            <FaArrowDown className="w-6 h-6" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
