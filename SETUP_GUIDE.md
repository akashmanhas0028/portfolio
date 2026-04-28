# 🚀 React Portfolio - Quick Start Guide

## Project Overview

Your portfolio has been converted from static HTML to a modern React + Tailwind CSS application with:

✅ **React 18** - Latest React version  
✅ **Tailwind CSS** - Utility-first CSS framework  
✅ **Vite** - Lightning-fast build tool  
✅ **Custom Cursor** - Interactive cursor tracking  
✅ **Smooth Animations** - Scroll-based reveal animations  
✅ **Responsive Design** - Mobile to desktop support

---

## 📦 Installation & Setup

### Step 1: Install Dependencies

Open terminal in the portfolio directory and run:

```bash
npm install
```

This installs all required packages:

- react (React library)
- react-dom (React DOM rendering)
- tailwindcss (CSS framework)
- vite (Build tool)
- postcss & autoprefixer (CSS processing)

### Step 2: Start Development Server

```bash
npm run dev
```

**Output will show:**

```
  VITE v5.0.8  ready in 234 ms

  ➜  Local:   http://localhost:3000/
  ➜  press h to show help
```

Open the URL in your browser. The page will auto-reload when you make changes!

### Step 3: Build for Production

When ready to deploy:

```bash
npm run build
```

Creates optimized files in the `dist/` folder.

---

## 📁 Project Structure Explained

```
portfolio/
│
├── public/                    # Static assets
│   ├── index.html            # Main HTML file
│   └── images/
│       └── image.jpeg        # Your profile image
│
├── src/                       # Source code
│   ├── components/           # React components
│   │   ├── Cursor.jsx        # Custom cursor component
│   │   ├── Navbar.jsx        # Navigation bar
│   │   ├── Hero.jsx          # Hero section
│   │   ├── About.jsx         # About section
│   │   ├── Skills.jsx        # Skills grid
│   │   ├── Projects.jsx      # Projects list
│   │   ├── Experience.jsx    # Experience timeline
│   │   ├── Contact.jsx       # Contact form
│   │   ├── Marquee.jsx       # Scrolling tech stack
│   │   ├── Footer.jsx        # Footer
│   │   └── index.js          # Reusable UI components
│   │
│   ├── hooks/                # React hooks
│   │   └── useAnimations.js  # Animation hooks
│   │       ├── useCustomCursor() - Cursor tracking
│   │       ├── useRevealOnScroll() - Scroll animations
│   │       └── useScrollNavbar() - Navbar scroll effect
│   │
│   ├── utils/                # Utility files
│   │   └── constants.js      # Projects, skills, experience data
│   │
│   ├── App.jsx               # Main app component
│   ├── main.jsx              # React entry point
│   └── index.css             # Global styles + Tailwind
│
├── package.json              # Dependencies & scripts
├── vite.config.js            # Vite configuration
├── tailwind.config.js        # Tailwind configuration
├── postcss.config.js         # PostCSS configuration
├── .eslintrc.cjs             # ESLint configuration
├── .gitignore                # Git ignore file
└── README.md                 # Documentation
```

---

## 🎨 How to Customize

### 1️⃣ Update Your Content

**Edit:** `src/utils/constants.js`

```javascript
export const projects = [
  {
    id: 1,
    title: "Your Project Title",
    description: "Your project description...",
    stack: ["React", "Node.js"],
    link: "https://your-project-link.com",
  },
];

export const skills = [
  { icon: "⚛️", name: "React.js", level: "Expert", width: 95 },
];

export const experience = [
  {
    period: "Jan 2024 — Present",
    role: "Your Position",
    company: "Company Name",
    description: "Your work description...",
  },
];
```

### 2️⃣ Update Personal Links

**Edit:** `src/components/Contact.jsx`

```javascript
<a href="mailto:your-email@example.com">Your Email</a>
```

**Edit:** `src/components/Footer.jsx`

```javascript
<a href="https://github.com/your-username">GitHub</a>
<a href="https://linkedin.com/in/your-profile">LinkedIn</a>
```

### 3️⃣ Change Colors

**Edit:** `tailwind.config.js`

```javascript
theme: {
  extend: {
    colors: {
      bg: "#0a0a0a",        // Background
      accent: "#ff6b35",    // Accent color (orange)
      accent2: "#ffb347",   // Accent hover
      text: "#f0ece4",      // Text color
      muted: "#777060",     // Muted text
    }
  }
}
```

### 4️⃣ Update Fonts

Default fonts are imported from Google Fonts in `public/index.html`

To change, update the font links and edit `tailwind.config.js`:

```javascript
fontFamily: {
  mono: "'DM Mono', monospace",
  sans: "'Syne', sans-serif",
  serif: "'Instrument Serif', serif",
}
```

### 5️⃣ Modify Animations

**Edit:** `tailwind.config.js`

```javascript
animation: {
  fadeUp: "fadeUp 0.7s ease-out forwards",
  marquee: "marquee 20s linear infinite",
}

keyframes: {
  fadeUp: {
    from: { opacity: "0", transform: "translateY(24px)" },
    to: { opacity: "1", transform: "translateY(0)" }
  }
}
```

---

## 🎯 Common Customization Tasks

### Change Hero Section Text

**File:** `src/components/Hero.jsx` (lines 15-30)

### Update About Section Image

1. Replace `images/image.jpeg` with your image
2. Update path in `src/components/About.jsx` (line 15)

### Add/Remove Skills

**File:** `src/utils/constants.js` → `export const skills`

### Modify Navbar Links

**File:** `src/components/Navbar.jsx` (lines 22-32)

### Update Contact Information

**File:** `src/components/Contact.jsx` (lines 30-50)

---

## 🚀 Deployment Options

### Option 1: Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

### Option 2: Netlify

```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

### Option 3: GitHub Pages

1. Build the project: `npm run build`
2. Push `dist` folder to `gh-pages` branch
3. Enable GitHub Pages in repository settings

---

## 📝 Available Scripts

```bash
npm run dev       # Start development server
npm run build     # Build for production
npm run preview   # Preview production build
npm run lint      # Check code with ESLint
```

---

## 🎨 Animation Features

### Fade-Up on Scroll

Add class `reveal` to any element:

```jsx
<div className="reveal">This element fades up when scrolled into view</div>
```

### Staggered Animation

```jsx
<div className="stagger-container">
  <div>Item 1 - animates first</div>
  <div>Item 2 - animates second</div>
</div>
```

### Cursor Hover Effects

Automatically triggers on link/button hover. Cursor expands and changes style.

---

## 🐛 Troubleshooting

### Port 3000 Already in Use

```bash
npm run dev -- --port 3001
```

### Hot Module Replacement (HMR) Issues

Clear browser cache and restart dev server:

```bash
npm run dev
```

### Build Errors

Clear node_modules and reinstall:

```bash
rm -rf node_modules
npm install
npm run build
```

### Images Not Loading

Ensure image path is correct:

- Images should be in `public/images/`
- Reference as `/images/image.jpeg` (with leading slash)

---

## 📚 Resources

- **React Docs**: https://react.dev
- **Tailwind CSS**: https://tailwindcss.com
- **Vite Guide**: https://vitejs.dev
- **Component Composition**: Study the components in `src/components/`

---

## ✨ Tips & Best Practices

1. **Performance**: Components are lazy-loaded with Intersection Observer
2. **Accessibility**: Use semantic HTML and proper ARIA labels
3. **Mobile First**: Test on mobile before desktop
4. **Build**: Always run `npm run build` before deploying
5. **Git**: Commit frequently with meaningful messages

---

## 📞 Support

If you encounter issues:

1. Check the browser console for errors (F12)
2. Review the component files for syntax
3. Ensure all dependencies are installed (`npm install`)
4. Clear cache and rebuild (`npm run build`)

---

**Happy coding! 🚀**

Built with React, Tailwind CSS, and ❤️
