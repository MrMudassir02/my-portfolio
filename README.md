Portfolio

A fast, responsive personal portfolio built with Next.js, React and Tailwind CSS. It showcases my projects and skills, supports light and dark themes, and includes a working contact form that sends email through a Next.js API route.

Live demo: https://portfolio-react-kappa-kohl.vercel.app/

Features
Responsive layout that works on mobile, tablet and desktop
Light and dark mode with a theme toggle that remembers your choice
Smooth scroll-reveal animations
Sections for About, Skills, Projects and Contact
Contact form backed by a server-side API route (/api/contact) that sends email via Gmail SMTP
Scroll-to-top button and a sticky navigation bar
Ready to deploy on Vercel
Tech Stack
Area	Tools
Framework	Next.js 15 (App Router), React
Styling	Tailwind CSS, PostCSS
Backend	Next.js Route Handlers, Nodemailer
Linting	ESLint
Hosting	Vercel
Featured Projects
AI Sports E-commerce
Aura of Shree
Prestige Property CRM
Project Structure
portfolio-react/
├── public/
│   └── projects/            # Project preview images
├── src/
│   ├── app/
│   │   ├── api/contact/     # Contact form API route
│   │   ├── globals.css
│   │   ├── layout.js
│   │   └── page.js
│   ├── components/          # Navbar, About, Skills, Projects, Contact, Footer, etc.
│   └── hooks/
│       └── useTheme.js      # Theme (light/dark) hook
├── .env.example
├── next.config.mjs
├── tailwind.config.js
└── package.json
Getting Started
Prerequisites
Node.js 18.18 or later
npm
Installation
bash
# Clone the repository
git clone https://github.com/MrMudassir02/portfolio-react.git
cd portfolio-react

# Install dependencies
npm install
Environment Variables

Copy the example file and fill in your own values:

bash
cp .env.example .env.local

The contact form sends email through Gmail, so you need a Gmail App Password (not your normal password). Create one at myaccount.google.com/apppasswords (2-Step Verification must be enabled). Use the variable names listed in .env.example.

Never commit .env.local. It is already listed in .gitignore.

Run the Development Server
bash
npm run dev

Open http://localhost:3000 in your browser.

Production Build
bash
npm run build
npm start
Deployment

The easiest way to deploy is with Vercel:

Import this repository into Vercel.
Set the Framework Preset to Next.js.
Add the same environment variables from .env.local under Settings → Environment Variables.
Deploy.

The contact form relies on a server-side API route, so static-only hosts such as GitHub Pages are not suitable.

Contact

Feel free to reach out through the contact form on the live site or connect with me on GitHub: @MrMudassir02.

License

This project is open source and available under the MIT License.Ï
