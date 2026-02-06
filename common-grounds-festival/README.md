# Common Grounds Community Festival Website

A beautiful, earthy website for the Common Grounds Community Festival at the Lookout in Otford, NSW.

## Features

- 🌿 Earthy, natural design with farm-themed background
- 📱 Fully responsive layout
- ⚡ Built with Vite + React for optimal performance
- 🎨 Custom animations and scroll effects
- ♿ Accessible and inclusive design

## Quick Start

### Local Development

1. Install dependencies:
```bash
npm install
```

2. Run development server:
```bash
npm run dev
```

3. Open http://localhost:5173 in your browser

### Build for Production

```bash
npm run build
```

## Deploy to Vercel

### Option 1: GitHub Integration (Recommended)

1. Push this project to GitHub
2. Go to [Vercel](https://vercel.com)
3. Click "Add New Project"
4. Import your GitHub repository
5. Click "Deploy"

### Option 2: Vercel CLI

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Login to Vercel:
```bash
vercel login
```

3. Deploy:
```bash
vercel --prod
```

### Option 3: Drag & Drop

1. Build the project: `npm run build`
2. Go to [Vercel](https://vercel.com)
3. Drag the `dist` folder to the Vercel upload area
4. Done!

## Project Structure

```
common-grounds-festival/
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Welcome.jsx
│   │   ├── Activities.jsx
│   │   ├── Benefits.jsx
│   │   ├── Location.jsx
│   │   ├── Safety.jsx
│   │   └── Footer.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
└── vite.config.js
```

## Technologies Used

- **Vite** - Fast build tool and dev server
- **React** - UI library
- **CSS3** - Styling with custom properties
- **Google Fonts** - Crimson Text & Darker Grotesque

## License

Created for the Common Grounds Community Festival
