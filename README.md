# Mohd Abdullah — Personal Portfolio 🚀

[![Live Demo](https://img.shields.io/badge/Live_Demo-portfolio.moab.workers.dev-0051C3?style=flat-square&logo=cloudflare&logoColor=white)](https://portfolio.moab.workers.dev)
[![Astro](https://img.shields.io/badge/Built_with-Astro_5-FF5D01?style=flat-square&logo=astro&logoColor=white)](https://astro.build)
[![Tailwind CSS v4](https://img.shields.io/badge/Styled_with-Tailwind_CSS_v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Deployed on Cloudflare Workers](https://img.shields.io/badge/Hosted_on-Cloudflare_Workers-F38020?style=flat-square&logo=cloudflare&logoColor=white)](https://workers.cloudflare.com)

A modern, high-performance developer portfolio built with **Astro 5**, styled with **Tailwind CSS v4**, and deployed on **Cloudflare Workers** using Static Assets. Designed with a sleek dark aesthetic, responsive layout, type-safe content collections, and smooth interactive UI components.

🔗 **Live Site:** [https://portfolio.moab.workers.dev](https://portfolio.moab.workers.dev)

---

## ✨ Features

- **⚡ Blazing Fast Performance:** 100% static HTML generation (SSG) with zero runtime overhead and instant global edge delivery via Cloudflare CDN.
- **🎨 Modern Dark Design:** Clean typography, glassmorphic cards, subtle gradients, and glowing accents built with Tailwind CSS v4.
- **📚 Type-Safe Content Collections:** Project showcases, work experience, and achievements managed through structured Markdown and JSON with Zod schema validation.
- **📱 Fully Responsive & Accessible:** Optimized for all screen sizes from mobile to wide monitors with accessible semantic markup.
- **📄 Downloadable Resume:** Integrated PDF resume viewer and download link.
- **📬 Interactive Contact Section:** Direct mail links, social media channels (GitHub, LinkedIn), and location badges.

---

## 🛠️ Tech Stack

| Technology | Purpose |
| :--- | :--- |
| **[Astro](https://astro.build)** | Web framework for content-driven static sites |
| **[Tailwind CSS v4](https://tailwindcss.com)** | Utility-first styling with the Vite plugin |
| **[Cloudflare Workers](https://workers.cloudflare.com)** | Edge deployment and static asset hosting |
| **[Wrangler CLI](https://developers.cloudflare.com/workers/wrangler/)** | Cloudflare developer tooling & deployment |
| **[TypeScript / Zod](https://zod.dev)** | Type checking and schema validation for content |

---

## 📁 Project Structure

```text
portfolio/
├── public/                     # Static public assets (icons, images, PDF resume)
│   ├── projects/               # Project screenshots & thumbnails
│   ├── resume/                 # Mohd_Abdullah_Resume.pdf
│   └── site.webmanifest        # PWA & browser manifest
├── src/
│   ├── components/             # Reusable Astro UI components
│   │   ├── Navbar.astro        # Sticky navigation bar
│   │   ├── Hero.astro          # Landing banner & call-to-action
│   │   ├── About.astro         # Bio & personal summary
│   │   ├── Skills.astro        # Categorized tech skills
│   │   ├── Projects.astro      # Featured projects grid
│   │   ├── Experience.astro    # Career & club timeline
│   │   ├── Contact.astro       # Contact form & social links
│   │   ├── Footer.astro        # Site footer & copyright
│   │   └── Logo.astro          # Custom brand SVG mark
│   ├── content/                # Content collections (Markdown / JSON)
│   │   ├── projects/           # Project case studies (.md)
│   │   ├── experience/         # Roles & timelines (.json)
│   │   └── achievements/       # Awards & fellowships (.json)
│   ├── content.config.ts       # Content collections schema definitions
│   ├── data/
│   │   └── meta.js             # Global personal info & links
│   ├── layouts/
│   │   └── Layout.astro        # Base HTML layout & SEO metadata
│   ├── pages/
│   │   └── index.astro         # Main landing page
│   └── styles/
│       └── global.css          # Tailwind CSS v4 entrypoint
├── astro.config.mjs            # Astro configuration
├── wrangler.jsonc              # Cloudflare Workers configuration
└── package.json                # Scripts and dependencies
```

---

## 🚀 Getting Started

### Prerequisites

Ensure you have **Node.js 22.12.0+** or later installed.

### 1. Clone the Repository

```bash
git clone https://github.com/MoAb786/portfolio.git
cd portfolio
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Start Local Development Server

```bash
npm run dev
```

Open [http://localhost:4321](http://localhost:4321) in your browser.

---

## 🧞 Available Scripts

| Command | Action |
| :--- | :--- |
| `npm run dev` | Starts local dev server at `localhost:4321` |
| `npm run build` | Builds production-ready static assets to `./dist/` |
| `npm run preview` | Previews the production build locally |
| `npm run deploy` | Builds the site and deploys directly to Cloudflare Workers |

---

## 🌐 Deployment

This project is deployed to **Cloudflare Workers** with Static Assets:

1. **Authenticate Wrangler:**
   ```bash
   npx wrangler login
   ```
2. **Deploy to Cloudflare:**
   ```bash
   npm run deploy
   ```

---

## 👤 Author

**Mohd Abdullah**
- **Website:** [portfolio.moab.workers.dev](https://portfolio.moab.workers.dev)
- **GitHub:** [@MoAb786](https://github.com/MoAb786)
- **LinkedIn:** [Mohd Abdullah](https://www.linkedin.com/in/moab786/)
- **Email:** [ma2745984@gmail.com](mailto:ma2745984@gmail.com)

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
