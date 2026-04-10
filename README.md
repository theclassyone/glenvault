# GlenVault

GlenVault is a centralized learning platform designed specifically for students studying under CAIE (Cambridge Assessment International Education) at Glenrich International. The platform provides easy access to past examination papers and high-quality, structured study notes in one accessible location.

## Project Overview

GlenVault aims to eliminate the friction points students face when preparing for CAIE exams by providing:
- 📄 Easy access to past examination papers
- 📝 High-quality, structured study notes
- A clean, readable format with examiner tips and tricks
- A simple, focused user experience

## Key Features

- **Centralization**: Single platform for past papers and notes
- **Accessibility**: Free, lightweight, and usable on all devices
- **Clarity**: Clean, readable notes with structured content
- **Exam-Focused**: Content aligned with real exam expectations
- **Simplicity**: Minimal friction navigation (Select level → choose resource → start learning)

## Technology Stack

This project is built with:
- [Next.js](https://nextjs.org) - React framework for production
- TypeScript - For type safety and better developer experience
- Tailwind CSS - For styling (inferred from project setup)

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

## Learn More

To learn more about Next.js, take a look at the following resources:
- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## CLI Responsibility System

GlenVault utilizes a specialized CLI-based development approach with clearly defined roles:

1. **Codex CLI** - Full Stack Engineer (Primary)
   - Core system development and integration
   - Frontend and backend logic
   - System architecture decisions

2. **Gemini CLI** - Frontend & Design Specialist
   - UI/UX design and implementation
   - Component design and notes experience
   - Visual and user-facing elements

3. **Copilot CLI** - Developer Support Engineer
   - Code quality, refactoring, and optimization
   - TypeScript interfaces and utilities
   - Performance improvements

4. **QA & Debug CLI** - Testing & Stability
   - End-to-end testing and bug detection
   - UI testing and accessibility checks
   - Edge case handling and bug fixing

## Long-Term Vision

To evolve GlenVault into a complete exam preparation ecosystem, including:
- Subject and topic-based notes
- Smart search and filtering
- Personalized study tools (bookmarks, tracking)
- Interactive and visual learning features

---

*GlenVault is built on the idea that: "Students shouldn't struggle to find resources — they should focus on understanding them."*