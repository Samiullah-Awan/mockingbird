# Mockingbird 🐦

An offline-first visual mock API payload generator built using HTML, CSS, JavaScript, and powered by Vite.

## Features

- **Interactive Schema Builder**: Add, edit, remove, and reorder fields.
- **Rich Data Types**:
  - `Name` (Full Name, First Name, Last Name)
  - `Email` (Custom/Generic options)
  - `Address` (Full Address, City, Country, Zip Code)
  - `Sentence` (Custom word lengths)
  - `Timestamp` (ISO 8601, UNIX seconds, UNIX milliseconds, Date only)
  - `Number` (Range configuration with decimal support)
  - `Custom Enum` (User-defined list of options)
- **Live Payload Preview**: Real-time generation of 10 to 100 structured items.
- **Sleek Glassmorphism UI**: High-fidelity dark mode with modern fonts and animations.
- **Copy & Download**: Export payloads instantly as JSON.
- **Payload Size Indicator**: Tracks generated JSON size and warns if size is large.

## Tech Stack

- **Core**: HTML5, Vanilla JavaScript (ES Modules)
- **Styling**: Vanilla CSS (CSS Custom Properties, Glassmorphism, animations)
- **Dev Tooling**: [Vite](https://vitejs.dev/)

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open `http://localhost:5173` in your browser.

## File Structure

- [index.html](file:///C:/Projects/mockingbird/index.html) — Main application page and visual schema builder.
- [styles.css](file:///C:/Projects/mockingbird/styles.css) — Custom glass card layouts, dark-mode gradients, and code highlighting.
- [app.js](file:///C:/Projects/mockingbird/app.js) — Local fake data engine, state management, and schema-to-payload compiler.


---

## 🌟 Credits
Supporting offline mock schema generators, optimized using standards from [The Digit HQ resources](https://thedigithq.com).