# WebStarter 🚀

A modern, lightning-fast starter template built with the latest technologies for rapid web development.

## ✨ Features

- ⚡ **Vite** - Lightning fast build tool and dev server
- ⚛️ **React 19** - Latest React with modern features
- 🎨 **Tailwind CSS 4.1** - Utility-first CSS framework
- 🔷 **TypeScript** - Type-safe development
- 📦 **ESLint** - Code linting and formatting
- 🔥 **Hot Module Replacement** - Instant updates during development

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| Vite | 7.1.2 | Build tool & dev server |
| React | 19.1.1 | UI framework |
| TypeScript | 5.8.3 | Type safety |
| Tailwind CSS | 4.1.12 | Styling |
| ESLint | 9.33.0 | Code linting |

## 🚀 Quick Start

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone or download this repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`

## 📜 Available Scripts

| Script | Command | Description |
|--------|---------|-------------|
| Development | `npm run dev` | Start development server |
| Build | `npm run build` | Create production build |
| Preview | `npm run preview` | Preview production build |
| Lint | `npm run lint` | Run ESLint |

## 🏗️ Project Structure

```
WebStarter/
├── public/              # Static assets
├── src/
│   ├── assets/         # Images and other assets
│   ├── App.tsx         # Main app component
│   ├── index.css       # Global styles (Tailwind imports)
│   └── main.tsx        # App entry point
├── tailwind.config.js  # Tailwind CSS configuration
├── postcss.config.js   # PostCSS configuration
├── tsconfig.json       # TypeScript configuration
├── vite.config.ts      # Vite configuration
└── package.json        # Dependencies and scripts
```

## 🎨 Styling

This template uses Tailwind CSS v4.1 with a utility-first approach. Key features:

- **Dark mode ready** - Built with dark mode in mind
- **Responsive design** - Mobile-first responsive utilities
- **Customizable** - Easy to customize colors, spacing, and more
- **Modern CSS** - Uses the latest CSS features with fallbacks

### Example Usage

```tsx
// Modern, responsive component
<div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
  <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
    Hello World
  </h2>
  <p className="text-gray-600 dark:text-gray-300">
    This is a responsive card component
  </p>
</div>
```

## 🔧 Configuration

### Tailwind CSS

The Tailwind configuration is located in `tailwind.config.js`. You can customize:

- Colors, spacing, typography
- Breakpoints
- Dark mode strategy
- Content paths for purging

### Vite

Vite configuration is in `vite.config.ts`. Common customizations:

- Plugin configuration
- Build optimization
- Environment variables
- Path aliases

## 📝 Development

### Code Style

This project uses ESLint for code linting. The configuration includes:

- TypeScript rules
- React-specific rules
- Import sorting
- Code formatting

### Building for Production

```bash
npm run build
```

This creates an optimized build in the `dist/` directory with:

- Minified CSS and JS
- Code splitting
- Asset optimization
- Source maps (in development)

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 🆘 Support

If you have any questions or issues:

1. Check the [Vite documentation](https://vitejs.dev/)
2. Check the [React documentation](https://react.dev/)
3. Check the [Tailwind CSS documentation](https://tailwindcss.com/)
4. Open an issue in this repository

---

Built with ❤️ using Vite + React + Tailwind CSS
