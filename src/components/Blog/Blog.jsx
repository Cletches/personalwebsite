import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaCalendar, FaClock, FaInstagram, FaLinkedin, FaLink,
  FaArrowRight, FaRss, FaTimes
} from 'react-icons/fa';
import ReactMarkdown from 'react-markdown';
import { Section, Button } from '../common';
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';
import { formatDate, copyToClipboard } from '../../utils/helpers';
import blogData from '../../data/blog.json';

/**
 * Blog post card component
 */
const BlogCard = ({ post, featured = false, onReadMore }) => {
  const [ref, isVisible] = useIntersectionObserver({ threshold: 0.1 });
  const [copied, setCopied] = useState(false);

  const shareUrl = `https://felixofori.dev/blog/${post.slug}`;

  const handleCopyLink = async () => {
    const success = await copyToClipboard(shareUrl);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const shareOnLinkedIn = () => {
    window.open(
      `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`,
      '_blank'
    );
  };

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5 }}
      className={`group bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg
        border border-gray-100 dark:border-gray-700
        hover:shadow-2xl transition-all duration-300
        ${featured ? 'lg:col-span-2 lg:grid lg:grid-cols-2' : ''}`}
    >
      {/* Image */}
      <div className={`relative overflow-hidden ${featured ? 'aspect-video lg:aspect-auto' : 'aspect-video'}`}>
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-full object-cover transition-transform duration-500
            group-hover:scale-105"
          loading="lazy"
        />
        {post.featured && (
          <div className="absolute top-3 left-3 px-3 py-1
            bg-primary-600 text-white text-xs font-medium rounded-full">
            Featured
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-3">
          {post.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="px-2 py-1 text-xs font-medium rounded
                bg-primary-100 dark:bg-primary-900/50
                text-primary-700 dark:text-primary-300"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Title */}
        <h3 className="font-heading font-bold text-xl text-gray-900 dark:text-white mb-3
          group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
          {post.title}
        </h3>

        {/* Excerpt */}
        <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-3">
          {post.excerpt}
        </p>

        {/* Meta */}
        <div className="flex items-center gap-4 text-xs text-gray-500 dark:text-gray-400 mb-4">
          <span className="flex items-center gap-1">
            <FaCalendar className="w-3 h-3" />
            {formatDate(post.date)}
          </span>
          <span className="flex items-center gap-1">
            <FaClock className="w-3 h-3" />
            {post.readTime} min read
          </span>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-gray-700">
          <button
            onClick={() => onReadMore(post)}
            className="flex items-center gap-2 text-sm font-medium
              text-primary-600 dark:text-primary-400 hover:underline"
          >
            Read More
            <FaArrowRight className="w-3 h-3" />
          </button>

          {/* Share buttons */}
          <div className="flex items-center gap-2">
            <button
              onClick={shareOnLinkedIn}
              className="p-2 rounded-lg text-gray-400 hover:text-blue-700
                hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              aria-label="Share on LinkedIn"
            >
              <FaLinkedin className="w-4 h-4" />
            </button>
            <button
              onClick={handleCopyLink}
              className={`p-2 rounded-lg transition-colors
                ${copied
                  ? 'text-green-500 bg-green-100 dark:bg-green-900/50'
                  : 'text-gray-400 hover:text-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              aria-label="Copy link"
            >
              <FaLink className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
};

/**
 * Blog post modal component
 */
const BlogModal = ({ post, onClose }) => {
  if (!post) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-800 rounded-xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-lg text-gray-500 hover:text-gray-700
            dark:text-gray-400 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700
            transition-colors z-10"
          aria-label="Close"
        >
          <FaTimes className="w-5 h-5" />
        </button>

        {/* Header image */}
        <div className="relative h-64 overflow-hidden rounded-t-xl">
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-4 left-6 right-6">
            <div className="flex flex-wrap gap-2 mb-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-1 text-xs font-medium rounded bg-white/20 text-white"
                >
                  {tag}
                </span>
              ))}
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-white">
              {post.title}
            </h2>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 md:p-8">
          {/* Meta */}
          <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400 mb-6 pb-6 border-b border-gray-200 dark:border-gray-700">
            <span className="flex items-center gap-1">
              <FaCalendar className="w-4 h-4" />
              {formatDate(post.date)}
            </span>
            <span className="flex items-center gap-1">
              <FaClock className="w-4 h-4" />
              {post.readTime} min read
            </span>
            <span>By {post.author}</span>
          </div>

          {/* Markdown content */}
          <div className="prose prose-lg dark:prose-invert max-w-none
            prose-headings:font-heading prose-headings:font-bold
            prose-h2:text-2xl prose-h2:mt-8 prose-h2:mb-4
            prose-h3:text-xl prose-h3:mt-6 prose-h3:mb-3
            prose-p:text-gray-600 dark:prose-p:text-gray-300 prose-p:leading-relaxed
            prose-a:text-primary-600 dark:prose-a:text-primary-400
            prose-strong:text-gray-900 dark:prose-strong:text-white
            prose-code:bg-gray-100 dark:prose-code:bg-gray-700 prose-code:px-1 prose-code:rounded
            prose-pre:bg-gray-900 prose-pre:text-gray-100
            prose-ul:text-gray-600 dark:prose-ul:text-gray-300
            prose-li:marker:text-primary-500">
            <ReactMarkdown>{post.content}</ReactMarkdown>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

/**
 * Blog section with posts and filtering
 */
const Blog = () => {
  const [selectedTag, setSelectedTag] = useState('All');
  const [selectedPost, setSelectedPost] = useState(null);

  const filteredPosts = useMemo(() => {
    if (selectedTag === 'All') {
      return blogData.posts;
    }
    return blogData.posts.filter((post) => post.tags.includes(selectedTag));
  }, [selectedTag]);

  // Get top tags for filtering
  const topTags = ['All', ...blogData.tags.slice(0, 6)];

  const handleReadMore = (post) => {
    setSelectedPost(post);
    document.body.style.overflow = 'hidden';
  };

  const handleCloseModal = () => {
    setSelectedPost(null);
    document.body.style.overflow = 'unset';
  };

  return (
    <Section
      id="blog"
      title="Blog & Insights"
      subtitle="Thoughts on software development, AI, and building in tech"
      dark
    >
      {/* Tag filters */}
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        {topTags.map((tag) => (
          <button
            key={tag}
            onClick={() => setSelectedTag(tag)}
            className={`px-4 py-2 rounded-lg font-medium text-sm transition-all duration-200
              ${selectedTag === tag
                ? 'bg-primary-600 text-white shadow-md'
                : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-600'
              }`}
          >
            {tag}
          </button>
        ))}
      </div>

      {/* Blog posts grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedTag}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredPosts.map((post, index) => (
            <BlogCard
              key={post.id}
              post={post}
              featured={index === 0 && selectedTag === 'All'}
              onReadMore={handleReadMore}
            />
          ))}
        </motion.div>
      </AnimatePresence>

      {/* Empty state */}
      {filteredPosts.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 dark:text-gray-400">
            No posts found with this tag.
          </p>
        </div>
      )}

      {/* RSS Feed link */}
      <div className="text-center mt-12">
        <Button
          variant="outline"
          icon={<FaRss />}
          href="/rss.xml"
        >
          Subscribe to RSS
        </Button>
      </div>

      {/* Blog post modal */}
      <AnimatePresence>
        {selectedPost && (
          <BlogModal post={selectedPost} onClose={handleCloseModal} />
        )}
      </AnimatePresence>
    </Section>
  );
};

export default Blog;
