# Personal Portfolio | Abdulla Al Muhit

[![Live Site](https://img.shields.io/badge/Live-Website-blue?style=for-the-badge&logo=vercel)](https://abdulla-al-muhit.web.app/)
[![Next.js](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)

A modern, high-performance personal portfolio built with **Next.js 15**, **TypeScript**, and **Redux Toolkit**. This project serves as a comprehensive showcase of my skills, professional experience, and technical projects, featuring a premium UI/UX design with smooth animations and state-of-the-art web practices.

---

## 🚀 Live Demo
Check out the live version here: **[abdulla-al-muhit.web.app](https://abdulla-al-muhit.web.app/)**

---

## ✨ Key Features

- **Next.js 15 App Router:** Modern architecture with Server Components and static site generation (SSG) for dynamic project routes.
- **Redux Toolkit State Management:** Centralized control for navigation, scroll behavior, and global UI states.
- **Strict TypeScript:** Comprehensive type safety across the entire codebase to ensure scalability and maintainability.
- **Framer Motion Animations:** Smooth, physics-based transitions, scroll-linked animations, and premium micro-interactions.
- **Responsive & Optimized UI:** Mobile-first design using Tailwind CSS and daisyUI, with optimized image loading via `next/image`.
- **Dynamic Project Details:** Automated generation of detailed project pages using static params.
- **Interactive Contact Form:** Robust form validation with **Zod** and `react-hook-form`, integrated with **EmailJS** for direct mailbox delivery.
- **Premium Preloader:** Custom terminal-themed loading experience that reflects developer identity.

---

## 🛠️ Tech Stack

### Frontend Core
- **Next.js 15** (App Router)
- **React 19**
- **TypeScript** (v5.6+)
- **Redux Toolkit** (Global State Management)

### Styling & Animations
- **Tailwind CSS** (Utility-first styling)
- **Framer Motion** (Motion UI)
- **daisyUI** (Component primitives)
- **Swiper.js** (Modern touch sliders)

### Utilities & Integrations
- **React Hook Form** + **Zod** (Form management & validation)
- **EmailJS** (Client-side email delivery)
- **Lucide React** (Modern iconography)

---

## 📁 Project Structure

```bash
src/
├── app/               # Next.js App Router (Routes & Groups)
├── assets/            # Static assets (Images, Logos)
├── components/        # Reusable UI systems
│   ├── layout/        # Navbar, Footer, Preloader
│   ├── pages/         # High-level page compositions
│   ├── sections/      # Home page sections (Hero, About, etc.)
│   └── ui/            # Atomic components (Cards, Buttons)
├── hooks/             # Custom React hooks (Scroll tracking, etc.)
├── lib/               # Utility functions & Static Data
├── schemas/           # Zod validation schemas
├── store/             # Redux Toolkit store & slices
└── types/             # Centralized TypeScript interfaces
```

---

## 🛠️ Setup & Local Development

### 1. Clone the repository
```bash
git clone https://github.com/mu-senpai/portfolio-website.git
cd portfolio-website
```

### 2. Install dependencies
```bash
npm install
```

### 3. Environment Variables
Create a `.env.local` file in the root directory and add your credentials:
```env
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
```

### 4. Run Development Server
```bash
npm run dev
```
The application will be available at `http://localhost:3000`.

---

## 📦 Deployment

The portfolio is configured for **Static Site Generation (SSG)** and is deployed on **Firebase Hosting**.

To build and export the project:
```bash
npm run build
```
This generates an `out/` directory. Deploy to Firebase using:
```bash
firebase deploy
```

---

## 👨‍💻 Author

**Abdulla Al Muhit**
- **LinkedIn:** [linkedin.com/in/mu-senpai](https://www.linkedin.com/in/mu-senpai/)
- **GitHub:** [@mu-senpai](https://github.com/mu-senpai)

---

## 📄 License
This project is [MIT](LICENSE) licensed.
