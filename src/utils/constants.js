// Navigation links
export const NAV_LINKS = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Projects', href: '#projects' },
  { name: 'Skills', href: '#skills' },
  { name: 'Experience', href: '#experience' },
  { name: 'Blog', href: '#blog' },
  { name: 'Contact', href: '#contact' },
];

// Social media links
export const SOCIAL_LINKS = {
  github: {
    name: 'GitHub',
    icon: 'FaGithub',
    url: 'https://github.com/Cletches',
  },
  linkedin: {
    name: 'LinkedIn',
    icon: 'FaLinkedin',
    url: 'https://www.linkedin.com/in/felix-ofori-633471215/',
  },
  instagram: {
    name: 'Instagram',
    icon: 'FaInstagram',
    url: 'https://www.instagram.com/_felix_ofori/',
  },
  youtube: {
    name: 'YouTube',
    icon: 'FaYoutube',
    url: 'https://www.youtube.com/@TechWalletorg',
  },
};

// Theme constants
export const THEMES = {
  LIGHT: 'light',
  DARK: 'dark',
};

// Animation durations (in ms)
export const ANIMATION_DURATION = {
  fast: 150,
  normal: 300,
  slow: 500,
};

// Breakpoints (matching Tailwind defaults)
export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
};

// Contact form configuration
export const CONTACT_CONFIG = {
  emailjsServiceId: 'YOUR_SERVICE_ID',
  emailjsTemplateId: 'YOUR_TEMPLATE_ID',
  emailjsPublicKey: 'YOUR_PUBLIC_KEY',
};

// SEO defaults
export const SEO_DEFAULTS = {
  title: 'Felix Ofori | Computer Science Student & Tech Entrepreneur',
  description: 'Building tech that empowers people to create wealth and impact.',
  image: '/og-image.png',
  url: 'https://felixofori.dev',
};

// Konami code sequence for easter egg
export const KONAMI_CODE = [
  'ArrowUp',
  'ArrowUp',
  'ArrowDown',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'ArrowLeft',
  'ArrowRight',
  'b',
  'a',
];
