import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import {
  FaUsers, FaEnvelope, FaTrash, FaSync, FaPaperPlane,
  FaCheckCircle, FaExclamationCircle, FaTimes, FaDownload
} from 'react-icons/fa';
import { getSubscribers, deleteSubscriber, getSubscriberCount } from '../lib/supabase';

/**
 * Newsletter Admin Dashboard
 * Manage subscribers and send newsletters
 */
const NewsletterAdmin = () => {
  const [subscribers, setSubscribers] = useState([]);
  const [subscriberCount, setSubscriberCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [sendingNewsletter, setSendingNewsletter] = useState(false);
  const [showComposeModal, setShowComposeModal] = useState(false);
  const [status, setStatus] = useState({ type: '', message: '' });

  // Newsletter form state
  const [newsletter, setNewsletter] = useState({
    subject: '',
    message: '',
  });

  // Fetch subscribers on mount
  useEffect(() => {
    fetchSubscribers();
    fetchSubscriberCount();
  }, []);

  const fetchSubscribers = async () => {
    setLoading(true);
    const result = await getSubscribers();
    if (result.success) {
      setSubscribers(result.data || []);
    } else {
      setStatus({
        type: 'error',
        message: 'Failed to fetch subscribers',
      });
    }
    setLoading(false);
  };

  const fetchSubscriberCount = async () => {
    const result = await getSubscriberCount();
    if (result.success) {
      setSubscriberCount(result.count);
    }
  };

  const handleDeleteSubscriber = async (email) => {
    if (!window.confirm(`Are you sure you want to delete ${email}?`)) {
      return;
    }

    const result = await deleteSubscriber(email);
    if (result.success) {
      setStatus({
        type: 'success',
        message: 'Subscriber deleted successfully',
      });
      fetchSubscribers();
      fetchSubscriberCount();
      setTimeout(() => setStatus({ type: '', message: '' }), 3000);
    } else {
      setStatus({
        type: 'error',
        message: 'Failed to delete subscriber',
      });
      setTimeout(() => setStatus({ type: '', message: '' }), 3000);
    }
  };

  const handleSendNewsletter = async (e) => {
    e.preventDefault();

    if (!newsletter.subject.trim() || !newsletter.message.trim()) {
      setStatus({
        type: 'error',
        message: 'Please fill in all fields',
      });
      setTimeout(() => setStatus({ type: '', message: '' }), 3000);
      return;
    }

    if (subscribers.length === 0) {
      setStatus({
        type: 'error',
        message: 'No subscribers to send to',
      });
      setTimeout(() => setStatus({ type: '', message: '' }), 3000);
      return;
    }

    setSendingNewsletter(true);
    setStatus({ type: '', message: '' });

    try {
      const serviceId = process.env.REACT_APP_EMAILJS_SERVICE_ID;
      const templateId = process.env.REACT_APP_EMAILJS_TEMPLATE_ID;
      const publicKey = process.env.REACT_APP_EMAILJS_PUBLIC_KEY;

      if (!serviceId || !templateId || !publicKey) {
        throw new Error('EmailJS not configured');
      }

      // Send email to each subscriber
      // Note: In production, you'd want to use a proper email service with batch sending
      // This is a simple implementation using EmailJS
      let successCount = 0;
      let failCount = 0;

      for (const subscriber of subscribers) {
        try {
          const templateParams = {
            from_name: 'Felix Ofori',
            reply_to: subscriber.email,
            message: `Subject: ${newsletter.subject}\n\n${newsletter.message}`,
          };

          await emailjs.send(serviceId, templateId, templateParams, publicKey);
          successCount++;

          // Add small delay to avoid rate limiting
          await new Promise(resolve => setTimeout(resolve, 1000));
        } catch (error) {
          console.error(`Failed to send to ${subscriber.email}:`, error);
          failCount++;
        }
      }

      setStatus({
        type: successCount > 0 ? 'success' : 'error',
        message: `Newsletter sent! Success: ${successCount}, Failed: ${failCount}`,
      });

      if (successCount > 0) {
        setNewsletter({ subject: '', message: '' });
        setShowComposeModal(false);
      }

      setTimeout(() => setStatus({ type: '', message: '' }), 5000);
    } catch (error) {
      console.error('Newsletter sending error:', error);
      setStatus({
        type: 'error',
        message: 'Failed to send newsletter. Please try again.',
      });
      setTimeout(() => setStatus({ type: '', message: '' }), 3000);
    } finally {
      setSendingNewsletter(false);
    }
  };

  const exportSubscribers = () => {
    const csvContent = 'data:text/csv;charset=utf-8,'
      + 'Email,Subscribed At\n'
      + subscribers.map(s => `${s.email},${new Date(s.subscribed_at).toLocaleDateString()}`).join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `subscribers_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-heading font-bold text-gray-900 dark:text-white mb-2">
            Newsletter Admin
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Manage subscribers and send newsletters
          </p>
        </div>

        {/* Status message */}
        {status.message && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`mb-6 p-4 rounded-lg flex items-center gap-3 ${
              status.type === 'success'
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

        {/* Stats Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700"
          >
            <div className="flex items-center gap-4">
              <div className="p-3 bg-primary-100 dark:bg-primary-900/50 rounded-lg">
                <FaUsers className="w-6 h-6 text-primary-600 dark:text-primary-400" />
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Total Subscribers</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {subscriberCount}
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700"
          >
            <div className="flex items-center gap-4">
              <div className="p-3 bg-green-100 dark:bg-green-900/50 rounded-lg">
                <FaEnvelope className="w-6 h-6 text-green-600 dark:text-green-400" />
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Active Subscribers</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {subscribers.length}
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700"
          >
            <button
              onClick={() => setShowComposeModal(true)}
              className="w-full h-full flex items-center justify-center gap-3 text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 transition-colors"
            >
              <FaPaperPlane className="w-5 h-5" />
              <span className="font-semibold">Send Newsletter</span>
            </button>
          </motion.div>
        </div>

        {/* Actions Bar */}
        <div className="flex flex-wrap gap-4 mb-6">
          <button
            onClick={fetchSubscribers}
            disabled={loading}
            className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors disabled:opacity-50"
          >
            <FaSync className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </button>

          <button
            onClick={exportSubscribers}
            disabled={subscribers.length === 0}
            className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors disabled:opacity-50"
          >
            <FaDownload className="w-4 h-4" />
            Export CSV
          </button>
        </div>

        {/* Subscribers Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden"
        >
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900 dark:text-white">
                    Email
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900 dark:text-white">
                    Subscribed Date
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900 dark:text-white">
                    Status
                  </th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-gray-900 dark:text-white">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                {loading ? (
                  <tr>
                    <td colSpan="4" className="px-6 py-8 text-center text-gray-500 dark:text-gray-400">
                      Loading subscribers...
                    </td>
                  </tr>
                ) : subscribers.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="px-6 py-8 text-center text-gray-500 dark:text-gray-400">
                      No subscribers yet
                    </td>
                  </tr>
                ) : (
                  subscribers.map((subscriber) => (
                    <tr
                      key={subscriber.id}
                      className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                    >
                      <td className="px-6 py-4 text-sm text-gray-900 dark:text-white">
                        {subscriber.email}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">
                        {new Date(subscriber.subscribed_at).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 dark:bg-green-900/50 text-green-800 dark:text-green-300">
                          Active
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button
                          onClick={() => handleDeleteSubscriber(subscriber.email)}
                          className="text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 transition-colors"
                          title="Delete subscriber"
                        >
                          <FaTrash className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Compose Newsletter Modal */}
        {showComposeModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-gray-200 dark:border-gray-700"
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-heading font-bold text-gray-900 dark:text-white">
                    Compose Newsletter
                  </h2>
                  <button
                    onClick={() => setShowComposeModal(false)}
                    className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                  >
                    <FaTimes className="w-6 h-6" />
                  </button>
                </div>

                <form onSubmit={handleSendNewsletter} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Subject *
                    </label>
                    <input
                      type="text"
                      value={newsletter.subject}
                      onChange={(e) => setNewsletter({ ...newsletter, subject: e.target.value })}
                      placeholder="Newsletter subject"
                      className="w-full px-4 py-3 rounded-lg bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Message *
                    </label>
                    <textarea
                      value={newsletter.message}
                      onChange={(e) => setNewsletter({ ...newsletter, message: e.target.value })}
                      placeholder="Write your newsletter message..."
                      rows={10}
                      className="w-full px-4 py-3 rounded-lg bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>

                  <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                    <p className="text-sm text-blue-800 dark:text-blue-300">
                      This will send to <strong>{subscribers.length}</strong> subscriber{subscribers.length !== 1 ? 's' : ''}.
                    </p>
                  </div>

                  <div className="flex gap-3">
                    <button
                      type="submit"
                      disabled={sendingNewsletter}
                      className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {sendingNewsletter ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <FaPaperPlane className="w-4 h-4" />
                          Send Newsletter
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => setShowComposeModal(false)}
                      disabled={sendingNewsletter}
                      className="px-6 py-3 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors disabled:opacity-50"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
};

export default NewsletterAdmin;
