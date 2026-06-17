# NayePankh Foundation Website

A React + Vite website for NayePankh Foundation featuring a modern purple theme, dark mode, internship program details, and donation support.

## 🏗️ Project Structure

```
├── public/
│   └── vite.svg             # Static asset referenced by the app
├── src/
│   ├── assets/              # Image and asset imports
│   │   └── .gitkeep
│   ├── App.jsx              # Main React application component
│   ├── App.css              # Component-specific styling
│   ├── index.css            # Global CSS variables and base styles
│   └── main.jsx             # React app entry point
├── .gitignore
├── eslint.config.js
├── index.html               # Vite HTML entrypoint
├── package.json
├── package-lock.json
├── README.md
└── vite.config.js
```

## ✨ Features

- **React + Vite**: Modern single-page application architecture
- **Dark Mode**: Toggle between light and dark purple themes
- **Responsive Layout**: Optimized for mobile, tablet, and desktop
- **Dynamic Internship Section**: Open details, application CTAs, and position cards
- **Animated Stats**: Smooth counter animations on the home page
- **Accessible Navigation**: Dropdown-based Get Involved menu and sticky header
- **Clean Source Layout**: `src/` contains app logic and styles only

## 🚀 Getting Started

### Prerequisites
- Node.js 14+ and npm

### Installation

```bash
npm install
npm run dev
```

### Build for production

```bash
npm run build
```

The development server runs on `http://localhost:5173`

## 📄 Pages

This app is built as an SPA-style site with in-app routing:
- **Home**: hero, stats, timeline, about, CTA, and donation section
- **Internship**: internship program overview, open positions, and application flow

## 🔧 Customization

### Colors & Theme
Edit `/src/index.css` to adjust the purple theme and dark mode variables.

### App Structure
Modify `/src/App.jsx` for layout, sections, and UI content.

## 📚 Technologies Used

- React
- Vite
- CSS variables

## 📜 License

© 2024 NayePankh Foundation. All rights reserved.
