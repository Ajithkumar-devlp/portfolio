# Project Structure

## ✅ Optimized CSS Architecture

All CSS has been consolidated into a single file for better maintainability and performance.

### CSS Files:
- **src/index.css** - Global styles, body, scrollbar
- **src/App.css** - App container, sections, titles
- **src/styles.css** - All component styles combined

### Component Files (JS only):
- src/components/Navbar.js
- src/components/Hero.js
- src/components/About.js
- src/components/Experience.js
- src/components/Projects.js
- src/components/Skills.js
- src/components/Achievements.js
- src/components/Contact.js
- src/components/Footer.js

## Benefits of Combined CSS:

1. **Single HTTP Request** - Faster page load
2. **Easier Maintenance** - One file to manage styles
3. **Better Caching** - Browser caches one file
4. **No Duplicate Code** - Shared styles in one place
5. **Simpler Imports** - Import once in App.js

## File Structure:
```
portfolio/
├── public/
│   ├── ajith_profile.jpg
│   └── index.html
├── src/
│   ├── components/
│   │   ├── About.js
│   │   ├── Achievements.js
│   │   ├── Contact.js
│   │   ├── Experience.js
│   │   ├── Footer.js
│   │   ├── Hero.js
│   │   ├── Navbar.js
│   │   ├── Projects.js
│   │   └── Skills.js
│   ├── App.css
│   ├── App.js
│   ├── index.css
│   ├── index.js
│   └── styles.css (Combined component styles)
├── .gitignore
├── package.json
└── README.md
```

## Run the Project:
```bash
npm start
```
