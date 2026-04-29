# Acadex

Acadex is a modern school management platform built for primary and junior high schools across Ghana. It provides a centralized solution for managing student records, attendance, fees, report cards, and parent communication — all within a single, offline-capable platform.

---

## Overview

The Acadex landing page is a marketing and lead generation site that communicates the platform's value proposition, showcases its core features, and collects contact inquiries from school administrators via a contact form.

The site is built with React and Vite, uses vanilla CSS for styling, and integrates Formspree for form submissions.

---

## Features

- Fully responsive layout optimized for desktop and mobile
- Dark and light theme toggle
- Smooth scroll navigation
- Animated hero section with dashboard mockup
- School marquee ticker
- Features, testimonials, FAQ, and contact sections
- Legal modals (Privacy Policy, Terms of Service, Cookie Policy)
- Contact form with Formspree submission and loading/error states
- SEO-optimized with meta tags, Open Graph, Twitter Card, and JSON-LD structured data

---

## Tech Stack

- React 19
- Vite 8
- Vanilla CSS
- Formspree (form handling)
- Google Fonts — Inter, Plus Jakarta Sans
- Material Icons Round

---

## Getting Started

### Prerequisites

- Node.js 18 or later
- npm

### Installation

```bash
npm install
```

### Environment Variables

Create a `.env` file in the root of the project with the following variable:

```
VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/your_form_id
```

Replace `your_form_id` with the endpoint provided in your Formspree dashboard. This variable is consumed by the contact form in `src/App.jsx`.

The `.env` file is excluded from version control via `.gitignore` to protect your endpoint.

### Development

```bash
npm run dev
```

The development server will start at `http://localhost:5173`.

### Production Build

```bash
npm run build
```

The output will be placed in the `dist/` directory.

---

## Project Structure

```
Acadex/
├── public/               Static assets served at the root
├── src/
│   ├── components/
│   │   └── Navbar.jsx    Navigation bar with mobile drawer
│   ├── App.jsx           Main application and all page sections
│   ├── index.css         Global styles and design system
│   └── main.jsx          React entry point
├── index.html            HTML shell with SEO meta tags
├── .env                  Environment variables (not committed)
├── .gitignore
├── package.json
└── vite.config.js
```

---

## Contact Form

The contact form collects the following fields:

- Full name
- School name
- Phone number
- Region
- Message

On submission, the data is sent to Formspree using the endpoint defined in `VITE_FORMSPREE_ENDPOINT`. A success message is displayed on successful delivery, and an error message is shown if the submission fails.

---

## License

All rights reserved. This project is proprietary and not open for redistribution.
