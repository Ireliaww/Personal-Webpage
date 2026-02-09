# Chenyu Wang - Personal Portfolio

A modern, responsive portfolio website built with Next.js 14, featuring AI-powered chat and stunning glassmorphism design.

![Portfolio Preview](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38bdf8?style=for-the-badge&logo=tailwind-css)

## 🚀 Features

- **Modern UI**: Dark mode by default with glassmorphism effects
- **Smooth Animations**: Powered by Framer Motion
- **AI Chat Widget**: Interactive assistant to answer questions about experience and projects
- **Responsive Design**: Mobile-first approach with full desktop support
- **Project Showcase**: Display of key projects with GitHub links
- **Skills Section**: Organized by category (Languages, AI/ML, Infrastructure)

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **UI Components**: Radix UI primitives
- **Fonts**: Geist Sans & Geist Mono

## 📦 Installation

1. Clone the repository:
```bash
git clone https://github.com/Ireliaww/Personal-Webpage.git
cd Personal-Webpage
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🎨 Customization

All content is centralized in `lib/data.ts`. Update this file to:
- Change bio information
- Add/remove projects
- Update skills
- Modify social links

## 🚢 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import to Vercel: [vercel.com/new](https://vercel.com/new)
3. Deploy with one click

### Other Platforms

Build the production bundle:
```bash
npm run build
npm start
```

## 📁 Project Structure

```
├── app/
│   ├── api/chat/          # Chat API endpoint
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/
│   ├── about.tsx          # About section
│   ├── chat-widget.tsx    # AI chat widget
│   ├── hero.tsx           # Hero section
│   ├── projects.tsx       # Projects showcase
│   └── skills.tsx         # Skills section
├── lib/
│   └── data.ts            # Content data
└── public/
    └── images/            # Project images

```

## 📝 License

MIT License - feel free to use this template for your own portfolio!

## 🤝 Contact

Chenyu Wang - [GitHub](https://github.com/Ireliaww) - chenyu.wang@example.com
