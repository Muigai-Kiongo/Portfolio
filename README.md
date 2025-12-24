# Samuel Muigai | Professional Portfolio v2

![Portfolio Preview](public/portfolio.png) 
A high-performance, responsive personal portfolio website built with **React**, **Vite**, and the cutting-edge **Tailwind CSS v4**. 

This project showcases a "Matte Dark" professional aesthetic, featuring GitHub-style repository cards, a passport-style profile section, and smooth CSS-driven animations.

## 🚀 Features

- **🎨 Modern Matte Dark Theme:** A custom-engineered deep slate color palette (`#0f172a`) that is easy on the eyes and code-syntax friendly.
- **⚡ Blazing Fast:** Powered by Vite for instant HMR (Hot Module Replacement) and optimized production builds.
- **📱 Fully Responsive:** - **Desktop:** Split-screen Hero and grid layouts.
  - **Mobile:** Adaptive "Little Hero" visuals and touch-friendly navigation.
- **💼 Dynamic Content:** All text, projects, and experience data are decoupled into a structured JSON-like data file for easy updates.
- **🛠️ GitHub-Style Repo Cards:** Custom components that mimic the GitHub UI to display open-source contributions without iframes.
- **⛔ Custom 404 Page:** A "Matrix/Hacker" style error page for broken links.

## 🛠️ Tech Stack

- **Frontend Library:** React 18
- **Build Tool:** Vite
- **Styling:** Tailwind CSS v4 (using `@tailwindcss/vite`)
- **Routing:** React Router DOM
- **Icons:** SVG & Custom CSS Shapes
- **Fonts:** Inter (Google Fonts)

## 📂 Project Structure

```bash
src/
├── assets/          # Static images (profile.jpg, bg-img.jpg)
├── components/      # Reusable UI components (Hero, Navbar, Projects, etc.)
├── data/            # Single source of truth for text & links
│   └── content.js   # <--- EDIT THIS FILE to update your portfolio text
├── App.jsx          # Main application layout and routing
├── index.css        # Global styles & Tailwind v4 theme configuration
└── main.jsx         # Entry point