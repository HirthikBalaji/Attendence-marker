# 📝 Attendance Marker

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![React](https://img.shields.io/badge/react-%2320232a.svg?style=flat&logo=react&logoColor=%2361DAFB)
![Vite](https://img.shields.io/badge/vite-%23646CFF.svg?style=flat&logo=vite&logoColor=white)

A premium, glassmorphism-styled web application designed to help faculty and class representatives quickly draft and format attendance messages.

## ✨ Features

- **🎨 Premium Glassmorphism UI**: A modern, sleek interface with smooth animations and dark mode aesthetics.
- **Message Formatting**:
  - **Auto-Greeting**: Automatically detects time of day to set "Good Morning", "Good Afternoon", or "Good Evening".
  - **Recipient Toggle**: Easily switch between "Sir" and "Madam" with a single click.
  - **Smart Roll Numbers**: 
    - Auto-pads single digits (e.g., `5` → `05`).
    - Formats to full ID: `CH.EN.U4RAI240XX`.
    - **Validation**: Strict input validation ensures only valid roll numbers (1-56) are processed.
- **⚡ Instant Preview**: Real-time message generation as you type.
- **📋 One-Click Copy**: Instantly copy the perfectly formatted message to your clipboard.

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm (v6 or higher)

### Installation

1.  **Clone the repository**
    ```bash
    git clone https://github.com/hirthikbalaji/attendance-marker.git
    cd attendance-marker
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Start the development server**
    ```bash
    npm run dev
    ```

4.  **Open your browser**
    Navigate to `http://localhost:8055` to view the app.

## 🛠️ Tech Stack

- **[React](https://reactjs.org/)** - Library for building user interfaces
- **[Vite](https://vitejs.dev/)** - Next Generation Frontend Tooling
- **CSS3** - Custom properties, Flexbox, and Animations (No external UI libraries used)

## 📂 Project Structure

```bash
attendance-marker/
├── public/
├── src/
│   ├── assets/
│   ├── App.css       # Main styles (Glassmorphism, Layouts)
│   ├── App.jsx       # Main application logic
│   ├── index.css     # Global resets and typography
│   └── main.jsx
├── package.json
└── vite.config.js
```

## 🤝 Contributing

Contributions are what make the open source community such an amazing place to be. Any contributions you make are **greatly appreciated**.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

## 👤 Author

**Hirthik Balaji**
- GitHub: [@hirthikbalaji](https://github.com/hirthikbalaji)
- LinkedIn: [Hirthik Balaji](https://in.linkedin.com/in/hirthik-balaji-c-519b77229)

---

*Made with ❤️ for efficiency.*
