# 🏹 Hunger Games Reaping Bowl

A dramatic, whimsical web app for randomly selecting names into groups — perfect for team assignments, classroom activities, or any situation where you need to randomly divide people with style!

![Reaping Bowl Preview](https://img.shields.io/badge/React-18.2-61DAFB?style=flat-square&logo=react)
![Vite](https://img.shields.io/badge/Vite-5.0-646CFF?style=flat-square&logo=vite)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

## ✨ Features

- **📝 Easy Name Entry**: Add names one per line or comma-separated
- **🏛️ Customizable Districts**: Create multiple groups with custom names
- **🎭 Dramatic Ceremony**: Watch names swirl in the reaping bowl with animated hand-drawing
- **✨ Beautiful Animations**: CSS-powered swirling names, glowing effects, and confetti celebration
- **📱 Responsive Design**: Works on desktop, tablet, and mobile
- **🎨 Hunger Games Theme**: Dark, dramatic aesthetic with gold accents

## 🚀 Getting Started

### Prerequisites

- Node.js 16+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/reaping-bowl.git
cd reaping-bowl

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` folder.

## 🌐 Deploying to GitHub Pages

1. Update the `base` in `vite.config.js` to match your repository name:
   ```js
   base: '/your-repo-name/',
   ```

2. Deploy using gh-pages:
   ```bash
   npm run deploy
   ```

3. In your GitHub repository settings, enable GitHub Pages and set the source to the `gh-pages` branch.

## 🎮 How to Use

1. **Enter Names**: Type or paste names into the text area (one per line or comma-separated)
2. **Configure Districts**: Set the number of groups and tributes per group
3. **Name Your Districts**: Customize each group's name (default: District 1, 2, etc.)
4. **Begin the Reaping**: Click the button to start the ceremony
5. **Draw Names**: Click "Draw a Name" for each tribute selection
6. **View Results**: See all selected tributes organized by district

## 🎨 Customization

### Changing Colors

Edit the CSS variables in `src/index.css`:

```css
:root {
  --gold: #D4AF37;
  --gold-light: #F4E4BA;
  --gold-dark: #8B7355;
  --crimson: #8B0000;
  --bg-primary: #0a0a12;
  /* ... more variables */
}
```

### Changing Fonts

The app uses Google Fonts (Cinzel and Crimson Text). Update the links in `index.html` and the CSS variables to change them.

## 📁 Project Structure

```
reaping-bowl/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Header.jsx / Header.css
│   │   ├── SetupPanel.jsx / SetupPanel.css
│   │   ├── ReapingCeremony.jsx / ReapingCeremony.css
│   │   └── Results.jsx / Results.css
│   ├── App.jsx / App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## 🛠️ Technologies Used

- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **CSS3** - Animations and styling (no external CSS frameworks)
- **Google Fonts** - Cinzel & Crimson Text typefaces

## 📄 License

MIT License - feel free to use this for your own projects!

## 🙏 Credits

Inspired by the Reaping ceremony from *The Hunger Games* by Suzanne Collins.

---

*May the odds be ever in your favor* ⚔️
