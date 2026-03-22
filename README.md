## 📸 Screenshots

<p align="center">
  <img src="./pophen-website/screenshots/homepage.png" width="48%" />
  <img src="./pophen-website/screenshots/aboutpage.png" width="48%" />
</p>

<p align="center">
  <img src="./pophen-website/screenshots/celings.png" width="48%" />
  <img src="./pophen-website/screenshots/mobilecleanunit.png" width="48%" />
</p>

# Pophen India Ltd - Cleanroom Engineering Website

A professional, high-performance web application for **Pophen Technology India Pvt Ltd**, a leader in cleanroom design, engineering, and manufacturing. This website showcases advanced contamination control solutions for pharmaceutical, semiconductor, biotechnology, and high-tech manufacturing industries.

## 🚀 Project Overview

This project is a modern, responsive React-based website built with Vite for optimal performance. It serves as a digital storefront and information hub for Pophen's modular cleanroom systems and turnkey engineering services.

### Key Business Segments
- **Life Science:** Pharmaceutical manufacturing, biotech labs, and medical device production.
- **High Tech:** Semiconductor fabrication and electronics production environments.

---

## 🛠 Tech Stack

- **Frontend Framework:** [React 19](https://react.dev/)
- **Build Tool:** [Vite 7](https://vite.dev/)
- **Routing:** [React Router 7](https://reactrouter.com/)
- **Contact Integration:** [EmailJS](https://www.emailjs.com/) for serverless form handling.
- **Styling:** Custom Vanilla CSS (Modular approach).
- **SEO & Metadata:** [React Helmet Async](https://github.com/staylor/react-helmet-async) (integrated for future-proofing) and standard Meta tags.

---

## 📂 Project Structure

The project follows a clean, modular architecture:

```text
pophen-website/
├── public/              # Static assets (favicons, etc.)
├── src/
│   ├── assets/          # Optimized WebP images and graphics
│   ├── components/      # Reusable UI components (Header, Footer)
│   ├── pages/           # Page-level components
│   │   ├── Home/        # Landing page with hero, activities, and news
│   │   ├── About/       # Company mission and targets
│   │   ├── Contact/     # Business details and EmailJS form
│   │   ├── CleanroomWalls/
│   │   ├── Ceilings/
│   │   ├── Doors/
│   │   ├── CleanroomWindows/
│   │   └── MobileCleanAirUnit/
│   ├── App.jsx          # Route definitions and layout
│   └── main.jsx         # Application entry point
├── index.html           # HTML template and SEO metadata
└── vite.config.js       # Vite configuration
```

---

## ✨ Features

- **Responsive Design:** Fully optimized for mobile, tablet, and desktop viewing.
- **Service Showcasing:** Detailed pages for Cleanroom Walls, Ceilings, Doors, Windows, and Mobile Units.
- **Turnkey Project Focus:** Highlights the "basis for turnkey projects" including design, engineering, and maintenance.
- **Interactive Contact Form:** Secure lead generation using EmailJS with automated replies.
- **Optimized Performance:** Uses WebP image formats and Vite's build optimization for fast load times.
- **SEO Ready:** Includes meta descriptions and keywords targeted at the cleanroom engineering industry in India.

---

## 🛠 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (Latest LTS recommended)
- npm or yarn

### Installation

1. Navigate to the website directory:
   ```bash
   cd pophen-website
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Build for production:
   ```bash
   npm run build
   ```

---

## 📧 Contact Configuration

The contact form uses **EmailJS**. To update the recipient email or templates:
1. Open `src/pages/Contact/Contact.jsx`.
2. Update the `serviceID`, `templateID`, and `publicKey` within the `sendEmail` function.

---

## 🏢 Business Information

- **Company:** Pophen Technology India Pvt Ltd
- **Address:** WeWork 247 Park, Vikhroli Corporate Park, LBS Marg, Mumbai, Maharashtra 400083, India
- **Specialization:** Modular Cleanroom Systems & Controlled Environment Solutions
- **Website Purpose:** Corporate identity and technical product showcase.

---

## 📜 License

© 2024 Pophen Technology India Pvt Ltd. All Rights Reserved.
