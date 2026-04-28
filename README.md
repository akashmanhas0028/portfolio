# Akash Manhas - Premium React Portfolio

A modern, premium portfolio website built with **React 18**, **Tailwind CSS**, **Vite**, and featuring smooth animations, custom cursor, and responsive design.

## 🎨 Features

✨ **Modern Design**

- Premium dark theme with custom color scheme
- Smooth scroll animations and transitions
- Custom animated cursor
- Responsive design (mobile, tablet, desktop)
- Noise overlay effect for depth

🚀 **Performance**

- Built with Vite for lightning-fast build times
- Optimized animations with CSS and JavaScript
- Intersection Observer for lazy animations
- Minimal dependencies

⚡ **Animations**

- Fade-up animations on scroll
- Staggered element animations
- Floating and glow effects
- Smooth marquee scrolling
- Custom cursor tracking

📱 **Responsive**

- Mobile-first design
- Tablet optimized
- Desktop enhanced with hover effects

## 📁 Project Structure

```
portfolio/
├── public/
│   ├── index.html
│   └── images/
│       └── image.jpeg
├── src/
│   ├── components/
│   │   ├── Cursor.jsx
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx
│   │   ├── Experience.jsx
│   │   ├── Contact.jsx
│   │   ├── Marquee.jsx
│   │   ├── Footer.jsx
│   │   └── index.js
│   ├── hooks/
│   │   └── useAnimations.js
│   ├── utils/
│   │   └── constants.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── .gitignore
```

## 🚀 Getting Started

### Prerequisites

- Node.js 16+
- npm or yarn package manager

### Installation

1. **Clone or navigate to the project:**

```bash
cd portfolio
```

2. **Install dependencies:**

```bash
npm install
```

3. **Start development server:**

```bash
npm run dev
```

The portfolio will open at `http://localhost:3000`

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

## 🛠️ Tech Stack

- **React 18** - UI Library
- **Tailwind CSS** - Utility-first CSS framework
- **Vite** - Next generation build tool
- **Framer Motion** - Animation library
- **PostCSS** - CSS post-processor
- **Autoprefixer** - Vendor prefix handler

## 📝 Configuration

### Tailwind CSS

Customizable colors, fonts, and animations in `tailwind.config.js`

### Vite

Fast development server and production build configuration in `vite.config.js`

## 🎯 Customization

### Colors

Edit the color variables in `tailwind.config.js`:

```javascript
colors: {
  bg: "#0a0a0a",
  accent: "#ff6b35",
  // ... more colors
}
```

### Fonts

The portfolio uses three font families:

- **Sans**: Syne (headings)
- **Mono**: DM Mono (code, labels)
- **Serif**: Instrument Serif (accents)

### Content

Update portfolio content in `src/utils/constants.js`:

- Projects
- Skills
- Experience
- Technologies

### Components

Each section is a standalone component in `src/components/`

## 📱 Responsive Breakpoints

- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

## 🎨 Animation Classes

- `.reveal` - Fade-up animation on scroll
- `.stagger-container` - Staggered children animations
- `.animate-marquee` - Continuous scrolling animation
- `.animate-pulse` - Pulsing animation

## 🔗 Links & Data

Update the following in components:

- **Email**: `src/components/Contact.jsx`
- **Social Links**: `src/components/Footer.jsx`
- **Projects**: `src/utils/constants.js`
- **Experience**: `src/utils/constants.js`

## 🚀 Deployment

### Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

### Netlify

```bash
npm install -g netlify-cli
netlify deploy
```

### GitHub Pages

Build and push `dist` folder to your gh-pages branch

## 📄 License

This project is open source and available under the MIT License.

## 👤 Author

**Akash Manhas**

- Email: akashmanhas038@gmail.com
- GitHub: [@akashmanhas0028](https://github.com/akashmanhas0028)
- LinkedIn: [Akash Manhas](https://www.linkedin.com/in/akash-manhas-09b67922b/)

## 🙏 Credits

- Design inspiration from premium portfolio websites
- Custom cursor implementation from web standards
- Animation effects using vanilla JavaScript and CSS
- Tailwind CSS for rapid styling

---

Built with ❤️ and too much coffee ☕
