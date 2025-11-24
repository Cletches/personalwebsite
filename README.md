# Felix Ofori - Personal Portfolio Website

A modern, professional portfolio website built with React and Tailwind CSS. Features smooth animations, dark mode, responsive design, and optimized performance.

## Features

- **Responsive Design**: Mobile-first approach with seamless experience across all devices
- **Dark Mode**: System preference detection with manual toggle
- **Smooth Animations**: Scroll-triggered animations using Intersection Observer
- **SEO Optimized**: Proper meta tags, Open Graph, and semantic HTML
- **Accessible**: ARIA labels, keyboard navigation, and proper contrast ratios
- **Performance Optimized**: Lazy loading, code splitting, and optimized assets

## Sections

1. **Hero**: Animated typing effect with parallax background
2. **About**: Timeline, achievements, and rotating fun facts
3. **Projects**: Filterable portfolio with modal details
4. **Skills**: Animated progress bars with certifications
5. **Experience**: Timeline with testimonials carousel
6. **Blog**: Card-based posts with social sharing
7. **Contact**: Form with validation and social links

## Tech Stack

- **Framework**: React 18
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: React Icons
- **Fonts**: Inter & Poppins (Google Fonts)

## Getting Started

### Prerequisites

- Node.js 16+
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/felixofori/portfolio.git
cd portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
```

The build will be optimized and output to the `build` folder.

## Customization

### Personal Data

Update your information in `src/data/`:
- `personal.json` - Name, bio, social links
- `projects.json` - Your projects
- `skills.json` - Skills and certifications
- `experience.json` - Work history and education
- `blog.json` - Blog posts

### Styling

- Colors and theme: `tailwind.config.js`
- Global styles: `src/index.css`

### Contact Form

Replace the placeholder values in `src/utils/constants.js` with your EmailJS or Formspree credentials:

```javascript
export const CONTACT_CONFIG = {
  emailjsServiceId: 'YOUR_SERVICE_ID',
  emailjsTemplateId: 'YOUR_TEMPLATE_ID',
  emailjsPublicKey: 'YOUR_PUBLIC_KEY',
};
```

## Project Structure

```
src/
├── components/
│   ├── Hero/
│   ├── About/
│   ├── Projects/
│   ├── Skills/
│   ├── Experience/
│   ├── Blog/
│   ├── Contact/
│   ├── Footer/
│   ├── Navbar/
│   └── common/
├── hooks/
├── utils/
├── data/
├── context/
└── assets/
```

## Easter Egg

Try the Konami code: ↑ ↑ ↓ ↓ ← → ← → B A

## Performance Tips

- Optimize images to WebP format
- Use CDN for static assets
- Enable gzip compression on server
- Add service worker for offline support

## Deployment

### Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

### Netlify

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start)

### GitHub Pages

Update `package.json`:
```json
{
  "homepage": "https://yourusername.github.io/portfolio"
}
```

Then run:
```bash
npm run build
npx gh-pages -d build
```

## License

MIT License - feel free to use this for your own portfolio!

## Acknowledgments

- Design inspiration from various Dribbble and Awwwards portfolios
- Icons from React Icons (Font Awesome, Simple Icons)
- Placeholder images from Unsplash

---

Built with ❤️ by Felix Ofori
