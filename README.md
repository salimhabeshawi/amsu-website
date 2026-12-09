# AMSU website

Informational site for the AASTU Muslim Students Union. Next.js 16, TypeScript, Tailwind CSS v4, next-intl, Zod.

## Run it

You need Node.js 20.9 or newer and pnpm (`npm install -g pnpm`).

    pnpm install
    pnpm dev          # http://localhost:3000
    pnpm build && pnpm start
    pnpm typecheck && pnpm lint

## Before you publish

- [ ] Fill in `src/config/site.ts`: email
- [ ] Confirm the official name (the logo says "Association", the site says "Union")
- [ ] Have a fluent Arabic reader check the Arabic name
- [ ] Replace all sample content, including the About text, the FAQ in `contact/page.tsx` and the home page text
- [ ] Replace the placeholder photos and sample PDF
- [ ] Set `NEXT_PUBLIC_SITE_URL` to your real address (see `env.example`)

## Where things are

| To change                           | Edit                                                    |
| ----------------------------------- | ------------------------------------------------------- |
| Name, links, email, verse or hadith | `src/config/site.ts`                                    |
| Events                              | `src/content/events.ts`                                 |
| Announcements                       | `src/content/news.ts`                                   |
| Programs                            | `src/content/programs.ts`                               |
| Leaders                             | `src/content/leaders.ts`                                |
| Resources                           | `src/content/resources.ts` (files go in `public/files`) |
| Home, About, Contact page text      | `src/app/[locale]/...page.tsx`                          |
| Colours and fonts                   | `src/app/globals.css`, `src/app/[locale]/layout.tsx`    |

**Add an item:** copy an existing entry, give it a new `id` and `slug` (lowercase and hyphens), and set `isPlaceholder: false`. That removes the "Sample" tag. A wrong field stops the build with an error naming it.

Event times use Ethiopian local time written as `2027-03-06T15:00:00+03:00` (24-hour international clock, so 15:00 is 3 PM, or 9 o'clock Ethiopian time).

**Leader photo:** put a square image in `public/images/leaders/` and add `photo: "/images/leaders/file.jpg"`. `leaders.ts` currently generates empty slots; replace it with a plain list of people when you have names.

## Images

Keep the same file name to replace one without touching code. Compress photos to under about 200 KB, and get permission from anyone shown.

| File in `public/images`      | Where                                            | Size (px)   |
| ---------------------------- | ------------------------------------------------ | ----------- |
| hero.jpg                     | Home, inside the star (keep the subject centred) | 1000 x 1000 |
| gallery-1.jpg                | Home photo strip, wide                           | 1200 x 900  |
| gallery-2.jpg, gallery-3.jpg | Home photo strip                                 | 900 x 900   |
| about.jpg                    | About                                            | 1200 x 900  |
| event-*.jpg                  | Event pages                                      | 1200 x 750  |
| logo.png                     | Footer                                           | 460 x 460   |
| emblem.png                   | Header, leader cards (cut from the logo)         | 192 x 192   |
| share.png                    | Link previews on Telegram and social media       | 1200 x 630  |

`scripts/make-assets.py <logo.png>` regenerates these from a new logo. It **overwrites the photos with placeholders**, so back up real photos first.

## Deploy on Vercel

Push to GitHub, import the repository at vercel.com, add `NEXT_PUBLIC_SITE_URL`, deploy. Content changes go live when you push. Event lists refresh hourly.

## Add Amharic or Arabic

Add the locale in `src/i18n/routing.ts` and create `src/messages/<locale>.json`. In version 1 only navigation and common labels are in that file; move page text there (and add per-language content) before launching a second language. Add an Ethiopic font for Amharic, and add the language code to the `dir` check in the layout for any right-to-left language.

## Add a backend later (Supabase)

1. Create a Supabase project and one table per content type, with the same fields as each `features/*/schema.ts`.
2. Add the keys to environment variables. Never expose the service key to the browser.
3. Turn on Row Level Security: public read for published rows, writes only for admins.
4. Change the inside of each `repository.ts` to query Supabase. Pages stay the same.
5. Move images and files to Supabase Storage, store their URLs, and allow that host in `next.config.ts`.
6. Add authentication and the admin pages last.

## Choices that differ from the original brief

shadcn/ui and Motion were left out because nothing needed them: the menu and FAQ use native HTML and the one animation is CSS.
