# 🔐 Password Generator (HTML, CSS, JavaScript)

A fully client-side password generator built with **vanilla HTML, CSS, and JavaScript**. It creates strong, random, customizable passwords using the **Web Crypto API** for secure randomness — no backend, no external API, and no data ever leaves your browser.

## 🚀 Live Demo
Open `index.html` in your browser, or enable **GitHub Pages** for this repo (Settings → Pages → Deploy from branch → `main` → `/root`).

## ✨ Features
- 🎚️ Adjustable password length (6–32 characters) via slider
- ☑️ Toggle uppercase, lowercase, numbers, and symbols
- 🚫 Option to exclude ambiguous characters (`0`, `O`, `l`, `1`, `I`)
- 📊 Real-time strength meter (Weak / Medium / Strong)
- 📋 One-click copy to clipboard with confirmation message
- 🔒 Cryptographically secure randomness via `crypto.getRandomValues()`
- 📱 Fully responsive design

## 🛠️ Tech Stack
- **HTML5** – page structure
- **CSS3** – styling, layout, responsiveness
- **JavaScript (ES6+)** – password logic, DOM manipulation
- **Web Crypto API** – secure random number generation
- **Clipboard API** – copy-to-clipboard functionality

## 📂 Project Structure
```
password-generator/
├── index.html      # Main HTML structure
├── style.css       # Styling and responsive design
├── script.js       # Password generation logic
└── README.md        # Project documentation
```

## ▶️ How to Run Locally
1. Clone this repository:
   ```bash
   git clone https://github.com/<your-username>/password-generator.git
   ```
2. Open the folder and double-click `index.html`, or serve it with a local server:
   ```bash
   npx serve .
   ```
3. Adjust the settings and click "Generate Password."

## 🔮 Future Enhancements
- Password history list (recently generated passwords)
- Passphrase generation mode (e.g., "correct-horse-battery-staple")
- "Have I Been Pwned" API integration to check for breached passwords
- Dark mode toggle

## 📄 License
This project is open source and available under the [MIT License](LICENSE).
