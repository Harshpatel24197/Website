# Interactive Resume & Portfolio Website

A stunning, ultra-premium interactive portfolio and resume website built using pure, high-performance web standards (HTML5, Vanilla CSS3, and Vanilla JavaScript). It features dual-theme support, a bidirectional on-page live customizer panel, and a print-optimized design system.

Live Preview customization allows any text or structural element to be edited directly on-page, syncing changes instantly to print-ready PDF formats.

---

## 🌟 Key Features

*   **Premium Visual Aesthetics**: Responsive grid system with translucent glassmorphic components (`backdrop-filter`) and smooth timing-curve transition effects.
*   **Dual Theme Support**: Liquid-smooth theme switching between deep slate **Dark Mode** and warm **Light Mode**.
*   **Aesthetic Accents Selection**: Seamless transitions between 4 color palettes: Electric Indigo, Emerald Oasis, Sunset Rose, and Warm Amber.
*   **Bidirectional Live Customizer**: Enter *Live Edit* to type directly into any text block on the page or use the drawer input controls, including dynamic list items (Experience, Skills, Projects).
*   **Pristine Physical PDF Exporter**: High-contrast, clean physical document layout built with dedicated `@media print` rules, automatically removing navigation bars, forms, buttons, and decorative blobs when printing or saving as PDF.
*   **High Performance**: Lightweight static files with zero external dependencies, loading native inline vector SVGs instantly.

---

## 🛠️ Tech Stack

*   **Markup**: HTML5 Semantic Architecture
*   **Styling**: Vanilla CSS3 Variables & Responsive Media Queries
*   **Scripts**: Vanilla ES6+ Javascript DOM Engines
*   **Fonts**: Outfit & Inter (Google Fonts)

---

## 🚀 Running Locally

Because this project is built entirely on native web APIs with no packaging overhead, it has **zero dependencies**.

### Option A: Open Directly
Double-click `index.html` in your directory to launch it in any web browser.

### Option B: Local Web Server
To serve the files over a local development connection:

#### Python
```bash
python -m http.server 3000
```

#### Node.js (`http-server`)
```bash
npx http-server -p 3000
```
Then navigate to `http://localhost:3000`.

---

## 📄 PDF Exporting Settings

For the absolute best results when saving your resume as a PDF:
1. Open the website, toggle your preferred edits, and click **"Export PDF"**.
2. Set the Destination to **"Save as PDF"**.
3. Set the Paper Size to **"A4"** or **"Letter"**.
4. Check **"Background graphics"** if you wish to print the subtle grid borders, or uncheck for a completely clean white layout.
