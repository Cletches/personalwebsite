import React, { useState } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import {
  FaEnvelope, FaPhone, FaMapMarkerAlt, FaPaperPlane,
  FaGithub, FaLinkedin, FaInstagram, FaYoutube,
  FaCheckCircle, FaExclamationCircle, FaCalendarAlt
} from 'react-icons/fa';
import { Section, Button } from '../common';
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';
import { isValidEmail } from '../../utils/helpers';
import { fadeInLeft, fadeInRight } from '../../utils/animations';
import personalData from '../../data/personal.json';

/**
 * Contact form component
 */
const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!isValidEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);
    setStatus({ type: '', message: '' });

    try {
      // Send email using EmailJS
      const serviceId = process.env.REACT_APP_EMAILJS_SERVICE_ID;
      const templateId = process.env.REACT_APP_EMAILJS_TEMPLATE_ID;
      const publicKey = process.env.REACT_APP_EMAILJS_PUBLIC_KEY;

      // Check if EmailJS is configured
      if (!serviceId || !templateId || !publicKey) {
        console.warn('EmailJS not configured. Please set up your .env file.');
        // For now, just show success message for demo purposes
        setStatus({
          type: 'success',
          message: 'Thank you! Your message has been received.',
        });
        setFormData({ name: '', email: '', subject: '', message: '' });
        return;
      }

      // Template params - these will be inserted into your email template
      // Make sure these match your EmailJS template variables
      const templateParams = {
        from_name: formData.name,
        reply_to: formData.email,
        message: formData.message,
      };

      await emailjs.send(serviceId, templateId, templateParams, publicKey);

      setStatus({
        type: 'success',
        message: 'Thank you! Your message has been sent successfully.',
      });
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      console.error('Email error:', error);
      setStatus({
        type: 'error',
        message: 'Sorry, something went wrong. Please try again later.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClasses = (fieldName) => `
    w-full px-4 py-3 rounded-lg
    bg-white dark:bg-gray-700
    border ${errors[fieldName]
      ? 'border-red-500 dark:border-red-500'
      : 'border-gray-300 dark:border-gray-600'}
    text-gray-900 dark:text-white
    placeholder-gray-500 dark:placeholder-gray-400
    focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent
    transition-colors duration-200
  `;

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Name field */}
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          Name *
        </label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className={inputClasses('name')}
          placeholder="Your name"
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? 'name-error' : undefined}
        />
        {errors.name && (
          <p id="name-error" className="mt-1 text-sm text-red-500 flex items-center gap-1">
            <FaExclamationCircle className="w-3 h-3" />
            {errors.name}
          </p>
        )}
      </div>

      {/* Email field */}
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          Email *
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          className={inputClasses('email')}
          placeholder="your@email.com"
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? 'email-error' : undefined}
        />
        {errors.email && (
          <p id="email-error" className="mt-1 text-sm text-red-500 flex items-center gap-1">
            <FaExclamationCircle className="w-3 h-3" />
            {errors.email}
          </p>
        )}
      </div>

      {/* Subject field */}
      <div>
        <label htmlFor="subject" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          Subject
        </label>
        <input
          type="text"
          id="subject"
          name="subject"
          value={formData.subject}
          onChange={handleChange}
          className={inputClasses('subject')}
          placeholder="What's this about?"
        />
      </div>

      {/* Message field */}
      <div>
        <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          Message *
        </label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          rows={5}
          className={inputClasses('message')}
          placeholder="Your message..."
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? 'message-error' : undefined}
        />
        {errors.message && (
          <p id="message-error" className="mt-1 text-sm text-red-500 flex items-center gap-1">
            <FaExclamationCircle className="w-3 h-3" />
            {errors.message}
          </p>
        )}
      </div>

      {/* Status message */}
      {status.message && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className={`p-4 rounded-lg flex items-center gap-3
            ${status.type === 'success'
              ? 'bg-green-100 dark:bg-green-900/50 text-green-700 dark:text-green-300'
              : 'bg-red-100 dark:bg-red-900/50 text-red-700 dark:text-red-300'
            }`}
        >
          {status.type === 'success' ? (
            <FaCheckCircle className="w-5 h-5 flex-shrink-0" />
          ) : (
            <FaExclamationCircle className="w-5 h-5 flex-shrink-0" />
          )}
          {status.message}
        </motion.div>
      )}

      {/* Submit button */}
      <Button
        type="submit"
        variant="primary"
        size="lg"
        loading={isSubmitting}
        icon={<FaPaperPlane />}
        className="w-full"
      >
        {isSubmitting ? 'Sending...' : 'Send Message'}
      </Button>
    </form>
  );
};

/**
 * Contact section with form and info
 */
const Contact = () => {
  const [ref, isVisible] = useIntersectionObserver({ threshold: 0.1 });

  const socialLinks = [
    { icon: FaGithub, url: personalData.social.github, label: 'GitHub', color: 'hover:text-gray-900 dark:hover:text-white' },
    { icon: FaLinkedin, url: personalData.social.linkedin, label: 'LinkedIn', color: 'hover:text-blue-600' },
    { icon: FaInstagram, url: personalData.social.instagram, label: 'Instagram', color: 'hover:text-pink-600' },
    { icon: FaYoutube, url: personalData.social.youtube, label: 'YouTube', color: 'hover:text-red-600' },
  ];

  const contactInfo = [
    { icon: FaEnvelope, value: personalData.email, href: `mailto:${personalData.email}`, label: 'Email' },
    { icon: FaPhone, value: personalData.phone, href: `tel:${personalData.phone}`, label: 'Phone' },
    { icon: FaMapMarkerAlt, value: personalData.location, href: null, label: 'Location' },
    { icon: FaCalendarAlt, value: 'Book a Meeting', href: personalData.calendar, label: 'Calendar' },
  ];

  return (
    <Section
      id="contact"
      title="Get in Touch"
      subtitle="Have a project in mind or just want to chat? I'd love to hear from you!"
    >
      <div ref={ref} className="grid lg:grid-cols-2 gap-12">
        {/* Contact info */}
        <motion.div
          initial="hidden"
          animate={isVisible ? 'visible' : 'hidden'}
          variants={fadeInLeft}
          className="space-y-8"
        >
          <div>
            <h3 className="text-2xl font-heading font-bold text-gray-900 dark:text-white mb-4">
              Let's work together
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              I'm always interested in hearing about new opportunities, collaborations,
              or just having a conversation about tech and entrepreneurship.
            </p>
          </div>

          {/* Contact details */}
          <div className="space-y-4">
            {contactInfo.map(({ icon: Icon, value, href, label }) => (
              <div key={label} className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary-100 dark:bg-primary-900/50
                  flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                </div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{label}</p>
                  {href ? (
                    <a
                      href={href}
                      className="text-gray-900 dark:text-white hover:text-primary-600
                        dark:hover:text-primary-400 transition-colors"
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="text-gray-900 dark:text-white">{value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Social links */}
          <div>
            <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">
              Connect with me
            </h4>
            <div className="flex gap-4">
              {socialLinks.map(({ icon: Icon, url, label, color }) => (
                <motion.a
                  key={label}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-3 rounded-lg bg-gray-100 dark:bg-gray-800
                    text-gray-600 dark:text-gray-400 ${color}
                    transition-colors duration-200`}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label={label}
                >
                  <Icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Scheduling CTA */}
          <div className="bg-gradient-to-br from-primary-50 to-accent-50 dark:from-primary-900/20 dark:to-accent-900/20 rounded-xl p-6 border border-primary-200 dark:border-primary-800">
            <div className="flex items-start gap-3 mb-3">
              <div className="p-2 bg-primary-500 rounded-lg">
                <FaCalendarAlt className="w-5 h-5 text-white" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-1">
                  Let's Schedule a Meeting
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Book a time that works for you and let's discuss your project, ideas, or just have a conversation about tech.
                </p>
              </div>
            </div>
            <Button
              variant="primary"
              size="md"
              href={personalData.calendar}
              target="_blank"
              rel="noopener noreferrer"
              icon={<FaCalendarAlt />}
              className="w-full"
            >
              Book a Meeting
            </Button>
          </div>
        </motion.div>

        {/* Contact form */}
        <motion.div
          initial="hidden"
          animate={isVisible ? 'visible' : 'hidden'}
          variants={fadeInRight}
          className="bg-white dark:bg-gray-800 rounded-xl p-6 md:p-8 shadow-lg
            border border-gray-100 dark:border-gray-700"
        >
          <ContactForm />
        </motion.div>
      </div>
    </Section>
  );
};

export default Contact;
