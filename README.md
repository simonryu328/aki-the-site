# Aki Landing Page

A beautiful, space-themed landing page for Aki, an AI Companion application. Built with Next.js, TypeScript, Tailwind CSS, and Framer Motion.

## Features

- 🚀 **Hero Section** featuring the spaceship warp travel artwork
- 🎨 **Paper texture backgrounds** for a hand-drawn aesthetic
- ✨ **Smooth animations** with Framer Motion
- 📱 **Fully responsive** design
- 🎯 **Icon placeholders** ready for your custom sketched icons

## Getting Started

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Icon Format Recommendations

For the sketched icons you'll create, I recommend:

- **Format**: SVG (preferred) or PNG at 2x resolution
- **Style**: Match the hand-drawn aesthetic of your Alby artworks
- **Size**: 64x64px (SVG) or 128x128px (PNG @2x)
- **Colors**: Monochrome or simple 2-color designs work best
- **Background**: Transparent

Place your icons in `public/icons/` and update the `IconPlaceholder` component to use them.

## Deployment

This site can be deployed for free on:

- **Vercel** (recommended for Next.js): Connect your GitHub repo
- **Netlify**: Drag and drop the `out` folder after `npm run build`
- **GitHub Pages**: Use `next export` (static export)

## Project Structure

```
aki-site/
├── app/
│   ├── layout.tsx       # Root layout
│   ├── page.tsx         # Home page
│   └── globals.css      # Global styles
├── components/
│   ├── HeroSection.tsx      # Hero with spaceship
│   ├── FeaturesSection.tsx  # Feature cards
│   ├── StorySection.tsx      # Story about Aki/Alby
│   ├── CTASection.tsx        # Waitlist form
│   ├── Navigation.tsx        # Top nav
│   ├── Footer.tsx            # Footer
│   └── IconPlaceholder.tsx   # Placeholder for icons
├── public/
│   └── artworks_for_inspiration/  # Your artwork images
└── artworks_for_inspiration/      # Original artworks
```

## Customization

- **Colors**: Edit `app/globals.css` for color variables
- **Fonts**: Change fonts in `app/layout.tsx`
- **All copy (headlines, buttons, paragraphs, etc.)**: See **[CONTENT.md](./CONTENT.md)** for a full list of where each text lives and what to edit
- **Icons**: Replace `IconPlaceholder` with your custom icons

## License

MIT
