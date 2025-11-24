import React, { useState } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { FaGithub, FaLinkedin, FaInstagram, FaYoutube, FaHeart, FaArrowUp, FaCheckCircle } from 'react-icons/fa';
import { NAV_LINKS } from '../../utils/constants';
import { scrollToElement, isValidEmail } from '../../utils/helpers';
import personalData from '../../data/personal.json';
import { addSubscriber } from '../../lib/supabase';

/**
 * Footer component with navigation and social links
 */
const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const socialLinks = [
    { icon: FaGithub, url: personalData.social.github, label: 'GitHub' },
    { icon: FaLinkedin, url: personalData.social.linkedin, label: 'LinkedIn' },
    { icon: FaInstagram, url: personalData.social.instagram, label: 'Instagram' },
    { icon: FaYoutube, url: personalData.social.youtube, label: 'YouTube' },
  ];

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();

    // Validate email
    if (!email.trim()) {
      setStatus('error');
      setErrorMessage('Please enter your email address');
      setTimeout(() => {
        setStatus('');
        setErrorMessage('');
      }, 3000);
      return;
    }

    if (!isValidEmail(email)) {
      setStatus('error');
      setErrorMessage('Please enter a valid email address');
      setTimeout(() => {
        setStatus('');
        setErrorMessage('');
      }, 3000);
      return;
    }

    setIsSubmitting(true);
    setStatus('');
    setErrorMessage('');

    try {
      console.log('Attempting to subscribe:', email);

      // Save subscriber to database
      const { success, error: dbError } = await addSubscriber(email);

      console.log('Subscription result:', { success, error: dbError });

      if (!success) {
        setStatus('error');
        const errorMsg = dbError === 'This email is already subscribed!'
          ? 'This email is already subscribed!'
          : 'Failed to subscribe. Please try again later.';
        setErrorMessage(errorMsg);
        console.error('Database error:', dbError);
        setTimeout(() => {
          setStatus('');
          setErrorMessage('');
        }, 3000);
        setIsSubmitting(false);
        return;
      }

      // Send email notification (optional - you can remove this if you only want database storage)
      const serviceId = process.env.REACT_APP_EMAILJS_SERVICE_ID;
      const templateId = process.env.REACT_APP_EMAILJS_TEMPLATE_ID;
      const publicKey = process.env.REACT_APP_EMAILJS_PUBLIC_KEY;

      if (serviceId && templateId && publicKey) {
        try {
          const templateParams = {
            from_name: 'Newsletter Subscriber',
            reply_to: email,
            message: `New newsletter subscription from: ${email}`,
          };

          await emailjs.send(serviceId, templateId, templateParams, publicKey);
        } catch (emailError) {
          console.warn('Email notification failed, but subscription was saved:', emailError);
          // Don't fail the whole process if email notification fails
        }
      }

      setStatus('success');
      setEmail('');
      setTimeout(() => setStatus(''), 5000);
    } catch (error) {
      console.error('Newsletter subscription error:', error);
      setStatus('error');
      setErrorMessage('An unexpected error occurred. Please try again.');
      setTimeout(() => {
        setStatus('');
        setErrorMessage('');
      }, 3000);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main footer content */}
        <div className="py-12 grid md:grid-cols-3 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-heading font-bold bg-gradient-to-r from-primary-400 to-accent-400 bg-clip-text text-transparent">
              {personalData.name}
            </h3>
            <p className="text-gray-400 text-sm">
              {personalData.tagline}
            </p>
            {/* Social links */}
            <div className="flex gap-4">
              {socialLinks.map(({ icon: Icon, url, label }) => (
                <motion.a
                  key={label}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition-colors"
                  whileHover={{ scale: 1.2, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  aria-label={label}
                >
                  <Icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-heading font-semibold mb-4">Quick Links</h4>
            <nav className="grid grid-cols-2 gap-2">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.name}
                  onClick={() => scrollToElement(link.href.replace('#', ''))}
                  className="text-gray-400 hover:text-white text-sm text-left
                    transition-colors"
                >
                  {link.name}
                </button>
              ))}
            </nav>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-heading font-semibold mb-4">Stay Updated</h4>
            <p className="text-gray-400 text-sm mb-4">
              Subscribe to get updates on new projects and blog posts.
            </p>
            <form className="space-y-3" onSubmit={handleNewsletterSubmit}>
              <div className="flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  disabled={isSubmitting}
                  className="flex-grow px-4 py-2 rounded-lg bg-gray-800 border border-gray-700
                    text-white placeholder-gray-500 text-sm
                    focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent
                    disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                />
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-4 py-2 bg-primary-600 text-white rounded-lg text-sm font-medium
                    hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed
                    flex items-center justify-center min-w-[100px]"
                >
                  {isSubmitting ? (
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    'Subscribe'
                  )}
                </button>
              </div>

              {/* Success/Error messages */}
              {status === 'success' && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 text-green-400 text-sm"
                >
                  <FaCheckCircle className="w-4 h-4" />
                  <span>Thanks for subscribing!</span>
                </motion.div>
              )}

              {status === 'error' && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-red-400 text-sm"
                >
                  {errorMessage || 'Please enter a valid email address'}
                </motion.div>
              )}
            </form>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="py-6 border-t border-gray-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-400 text-sm flex items-center gap-1">
            &copy; {currentYear} {personalData.name}. Made with
            <FaHeart className="w-4 h-4 text-red-500 inline" />
            and lots of coffee.
          </p>

          {/* Back to top */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2 text-gray-400 hover:text-white
              text-sm transition-colors"
          >
            Back to top
            <FaArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
