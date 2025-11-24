import React from 'react';
import { motion } from 'framer-motion';

/**
 * Reusable button component with multiple variants
 */
const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  href,
  onClick,
  disabled = false,
  loading = false,
  icon,
  iconPosition = 'left',
  className = '',
  ...props
}) => {
  // Base classes
  const baseClasses = `
    inline-flex items-center justify-center font-medium
    rounded-lg transition-all duration-200
    focus:outline-none focus:ring-2 focus:ring-offset-2
    disabled:opacity-50 disabled:cursor-not-allowed
  `;

  // Variant classes
  const variantClasses = {
    primary: `
      bg-primary-600 text-white hover:bg-primary-700
      focus:ring-primary-500 shadow-md hover:shadow-lg
    `,
    secondary: `
      bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white
      hover:bg-gray-300 dark:hover:bg-gray-600
      focus:ring-gray-500
    `,
    outline: `
      border-2 border-primary-600 text-primary-600
      hover:bg-primary-600 hover:text-white
      dark:border-primary-400 dark:text-primary-400
      dark:hover:bg-primary-400 dark:hover:text-gray-900
      focus:ring-primary-500
    `,
    ghost: `
      text-gray-600 dark:text-gray-400
      hover:bg-gray-100 dark:hover:bg-gray-800
      hover:text-gray-900 dark:hover:text-white
      focus:ring-gray-500
    `,
    accent: `
      bg-accent-500 text-white hover:bg-accent-600
      focus:ring-accent-500 shadow-md hover:shadow-lg
    `,
  };

  // Size classes
  const sizeClasses = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg',
    xl: 'px-8 py-4 text-xl',
  };

  const classes = `
    ${baseClasses}
    ${variantClasses[variant]}
    ${sizeClasses[size]}
    ${className}
  `;

  const content = (
    <>
      {loading ? (
        <svg
          className="animate-spin -ml-1 mr-2 h-4 w-4"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
      ) : (
        icon && iconPosition === 'left' && <span className="mr-2">{icon}</span>
      )}
      {children}
      {icon && iconPosition === 'right' && !loading && (
        <span className="ml-2">{icon}</span>
      )}
    </>
  );

  // Render as link if href is provided
  if (href) {
    return (
      <motion.a
        href={href}
        className={classes}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        {...props}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      onClick={onClick}
      disabled={disabled || loading}
      className={classes}
      whileHover={!disabled ? { scale: 1.02 } : {}}
      whileTap={!disabled ? { scale: 0.98 } : {}}
      {...props}
    >
      {content}
    </motion.button>
  );
};

export default Button;
