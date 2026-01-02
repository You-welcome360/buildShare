## 🚀 buildShare

buildShare is a modern platform for creators to showcase projects, discover trending builds, and explore newly launched ideas from developers around the world.

Think of it as a place where what you build gets the visibility it deserves.

## ✨ Features

🧑‍💻 Project Showcase – Share projects you’ve built with the community

🔥 Trending & Featured Projects – Discover what’s popular right now

🆕 New Releases – See recently launched products and ideas

👍 Voting System – Upvote and downvote projects (with optimistic UI)

🔐 Authentication – Powered by Clerk

🛠 Admin Dashboard – Review, approve, or reject submitted projects

⚡ Fast & Modern UI – Built with Next.js App Router and shadcn/ui

## Tech Stack

Framework: Next.js (App Router)

Language: TypeScript

UI: Tailwind CSS + shadcn/ui

Database: PostgreSQL (via Drizzle ORM)

Auth: Clerk

Deployment: Vercel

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

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## 🛠 Development Notes

Main pages live in the app/ directory

Server Components are used by default for performance

Client Components are used only where interactivity is required (e.g. voting)

Server Actions handle mutations like voting and submissions

Styling is handled globally via Tailwind v4 and shadcn/ui theming

## 📁 Project Structure (Simplified)
app/
 ├─ page.tsx          # Homepage
 ├─ submit/           # Submit a project
 ├─ admin/            # Admin dashboard
components/
 ├─ products/         # Product cards & voting
 ├─ ui/               # shadcn/ui components
lib/
 ├─ product-actions   # Server actions
 ├─ product-select    # Database queries
db/
 ├─ schema.ts         # Drizzle schema


🤝 Contributing

Contributions, ideas, and feedback are welcome!

Fork the repo

Create a feature branch

Submit a pull request

## 📜 License

This project is open-source and available under the MIT License.

## 💡 Vision

buildShare exists to celebrate creativity, learning, and shipping.
Whether you’re a beginner or an experienced builder — what you build matters.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
