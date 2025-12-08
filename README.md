# 🏫 School Dashboard (Next.js)

<img alt="License" src="https://img.shields.io/badge/license-MIT-blue.svg">
<img alt="Next.js" src="https://img.shields.io/badge/next.js-v15+-black.svg">
<img alt="TypeScript" src="https://img.shields.io/badge/typescript-5.x-blue.svg">
<img alt="TailwindCSS" src="https://img.shields.io/badge/TailwindCSS-3.x-38B2AC.svg">

A **modern, production-ready School Dashboard** built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**.  
This project provides a fast, modular, and visually appealing dashboard for school management, course overviews, and student interactions.
---

---
## 🎥 Demo

Live Demo:
- Production: https://hmschool.netlify.app  
- Staging:
---

![alt text](image.png)


## 🚀 🚀 Highlights 

- ⚡ Super fast performance (Next.js 15 + Turbopack)
- 🧩 Modular component structure
- 🎨 Tailwind CSS se responsive aur modern UI
- 🔒 TypeScript for error-free coding
- 📱 Fully responsive (Mobile, Tablet, Desktop)
🔧 Future updates ke liye highly scalable architecture
---

## 🧭 Table of Contents

- [Demo](#demo)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Available Scripts](#available-scripts)
- [Project Structure](#project-structure)
- [Deployment](#deployment)
- [Testing & Linting](#testing--linting)
- [Contributing](#contributing)
- [License](#license)
- [Contact](#contact)
- [Acknowledgements](#acknowledgements)


## ✨ Features

- 🧭 Next.js 15 App Router (Server & Client Components)
- 💻 TailwindCSS for clean UI
- 💅 Accessible UI with keyboard support
- ♿ Reusable UI components (/components/ui)
- 🧱 UI primitives in `src/components/ui`
- 📄 Ready pages — Home, Courses, Contact
- ⚙️ Preconfigured ESLint + Prettier

---

## 🧰 Tech Stack

| Technology | Purpose |
|-------------|----------|
| **Next.js 15 (App Router)** | React framework |
| **TypeScript** | Static typing |
| **Tailwind CSS** | Styling |
| **PostCSS** | CSS optimization |
| **Vercel / Netlify** | Deployment |
| **GitHub** | Version control |

---

## ⚙️ Getting Started

### 🪄 Prerequisites

- Node.js 18.x or newer (LTS)
- npm / pnpm / yarn
- Git

### 🧩 Installation (Windows PowerShell)

```bash
# Clone the repository
git clone https://github.com/hars01/School-Dashboard-NextJs/

# Move into the project folder
cd firstproject

# Install dependencies
npm install

# Run the development server
npm run dev

🔑 Environment Variables

Create a .env.local file in the root directory.

Example:

NEXT_PUBLIC_APP_NAME=School Dashboard


⚠️ Never commit your .env.local file or API keys.

📜 Available Scripts
Command	Description
npm run dev	Start development server
npm run build	Build production version
npm start	Run the production build
npm run lint	Check lint issues
npm run format	Format code with Prettier


🗂️ Project Structure

firstproject/
├── public/              # Static assets
├── src/
│   ├── app/
│   │   ├── contact/     # Contact page
│   │   ├── courses/     # Courses listing
│   │   ├── layout.tsx   # Root layout
│   │   ├── page.tsx     # Home page
│   │   └── global.css   # Global styles
│   ├── components/
│   │   ├── ui/          # UI reusable components
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   ├── HeroSection.tsx
│   │   └── FeaturedCourses.tsx
│   ├── data/            # Static JSON data (e.g., music_courses.json)
│   ├── lib/             # Utility functions
│   └── utils/           # Helper scripts
├── tailwind.config.ts
├── postcss.config.js
├── next.config.ts
├── tsconfig.json
└── package.json


🧪 🧪 Testing & Linting

Jest + RTL → Unit Tests

Playwright / Cypress → E2E Tests

ESLint + Prettier → Code quality

Commands:
npm run lint
npm run test


🤝 Contributing

Contributions are always welcome!

Fork the repo

Create your branch: git checkout -b feat/your-feature

Commit changes and test locally

Submit a PR with a detailed description

📜📜 License
Project MIT License under release hai.
License file me full details available hai.

📬 Contact

Maintainer: Harsh Mishra
LinkedIn: https://www.linkedin.com/in/harsh-mishra-418057256/
GitHub: https://github.com/hars01/

🙏 Acknowledgements

Tailwind Labs
Vercel
Next.js Framework
Open Source Community
Open-source community contributors

🧩 Engineering Summary
Inputs	Node.js environment, .env.local variables
Outputs	Static/SSR-ready dashboard
Error Modes	Build errors, missing env, port conflicts
Success Criteria	npm run dev and npm run build work flawlessly

"A clean and simple dashboard represents a well-managed school." ✨
