# Tyler Farkas - AI Developer Portfolio

A modern, **story-driven** portfolio that takes recruiters on a journey—not just showing what you've built, but WHY and HOW. Built with Next.js, TypeScript, Tailwind CSS, and Framer Motion.

## Featured Projects

- **Farkas.AI**: AI consulting platform connecting businesses with custom ML solutions
- **Review Bomb Me**: AI-powered review management platform using NLP and sentiment analysis
- **Shopfluence**: Visual AI shopping platform processing 1M+ images with GCP pipeline and reranker
- **Jordane Chat Support**: Production RAG pipeline with vector database and OpenAI API
- **Letters from a Coder**: Technical blog on AI development and ML engineering

## Features

- 🎭 **Storytelling approach** - Not just a portfolio, it's your journey
- 💡 **Philosophy section** - Show HOW you think about building AI
- 🗺️ **Interactive journey timeline** - Visual story of your evolution
- 📊 Real AI projects showcase with context
- 🎥 Video introduction section
- 👤 Professional profile display with social links (GitHub, LinkedIn, Blog)
- ✨ **Interactive animations** with Framer Motion
- 🎨 Modern, responsive design with smooth transitions
- ⚡ Fast performance with Next.js 15
- 🎯 Optimized for AI software developer roles
- 🚀 Scroll-to-top button and viewport animations
- 💫 Animated gradient backgrounds and floating elements

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Add your content:

   **Profile Picture**: Add your photo to `/public/assets/profile.jpg`
   
   **Intro Video**: Add your introduction video to `/public/assets/intro-video.mp4`
   
   **Project Images**: Add project screenshots to `/public/assets/project1.jpg`, `project2.jpg`, etc.

3. Customize your information:

   - Edit personal details in `app/components/Hero.tsx`
   - Update projects in `app/components/Projects.tsx`
   - Modify skills and technologies as needed

### Running Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Customization Guide

### Update Personal Information

Portfolio is already configured with:
- ✅ Real social links (GitHub: tylercreatingthings, LinkedIn: tylerfarkas)
- ✅ Blog link (lettersfromacoder.com)
- ✅ Actual AI projects (Review Bomb Me, Shopfluence)
- ✅ Professional tagline and skills

To add more projects, edit `app/components/Projects.tsx`:

```typescript
{
  title: "Your Project Title",
  description: "Project description highlighting AI/ML aspects",
  technologies: ["Python", "TensorFlow", "etc"],
  category: "Computer Vision", // or "NLP", "ML", etc.
  githubUrl: "https://github.com/tylercreatingthings/repo",
  demoUrl: "https://demo-url.com", // optional
  imageUrl: "/assets/your-project.jpg",
}
```

### Styling

The portfolio uses Tailwind CSS. Main colors are:
- Primary: Indigo (`indigo-600`)
- Background: Gradient from slate to indigo
- Text: Gray scale

Modify colors in component files or add custom styles to `app/globals.css`.

## Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Deploy with one click!

### Other Platforms

This is a standard Next.js app and can be deployed to:
- Netlify
- AWS Amplify
- Cloudflare Pages
- Any platform supporting Next.js

## Project Structure

```
tyler-portfolio/
├── app/
│   ├── components/
│   │   ├── Hero.tsx          # Hero section with video & profile
│   │   ├── Projects.tsx      # Projects section
│   │   └── ProjectCard.tsx   # Individual project cards
│   ├── globals.css           # Global styles
│   ├── layout.tsx            # Root layout
│   └── page.tsx              # Main page
├── public/
│   └── assets/               # Images and videos
├── package.json
└── README.md
```

## Technologies Used

- **Next.js 15** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **React** - UI components

## Tips for Content

### Video Introduction
- Keep it 30-60 seconds
- Introduce yourself and your AI expertise
- Mention what you're passionate about
- Show your personality!

### Project Descriptions
- Highlight AI/ML techniques used
- Include metrics and results
- Mention scale and impact
- Use technical terminology appropriately

### Skills to Showcase
Common AI/ML skills to include:
- Machine Learning / Deep Learning
- NLP, Computer Vision, RL
- Python, PyTorch, TensorFlow
- Cloud platforms (AWS, GCP, Azure)
- MLOps tools

## License

MIT License - feel free to use this template for your own portfolio!

## Support

For issues or questions, please open an issue on GitHub.

---

Built with ❤️ using Next.js
