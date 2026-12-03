# Anjana Rodrigo | Portfolio

A single scrolling portfolio page in the colours of the YouTube channel art: orange, navy and cream.

Sections: hero, technology strip, Work (choose a project to read it), Experience timeline, Research (the paper told in six steps), About and Contact.

## Stack

Next.js 14 (App Router, TypeScript) | Tailwind CSS | lucide-react

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Where things are

| Piece | File |
|---|---|
| All facts: profile, projects, roles, research | `src/lib/content.ts` |
| The page and its sections | `src/components/Portfolio.tsx` |
| Colours and fonts | `tailwind.config.ts` |
| Hero lettering, banner pattern and motion | `src/app/globals.css` |
| Profile and cover images from the YouTube channel | `public/assets/brand/` |

Motion is limited to one hero sequence on load, the technology strip, and things that answer the reader. It is switched off for people who ask for reduced motion.
