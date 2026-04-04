# Numo Prototype

A bilingual (English/Arabic) maths learning app for students, built with Next.js 16 + Tailwind CSS.

## Architecture

### Routes
- `/` — Home: student selector, parent access passcode (`numo`)
- `/student/1` — Student dashboard: lesson map, points display, shop link
- `/student/1/video?lesson={id}` — Video explanation page (reads lesson from query param)
- `/student/1/practice?lesson={id}` — Quiz page (loads questions from library)
- `/student/1/reward?lesson={id}&correct={n}&total={n}` — Completion screen + points earned
- `/student/1/shop` — Shop: spend points on collectible items
- `/parent` — Parent dashboard (separate section)

### Library (`app/lib/`)
| File | Purpose |
|------|---------|
| `types.ts` | Core TypeScript types: `Lesson`, `Question`, `Lang` |
| `lessons.ts` | Lesson definitions — maps lesson IDs to title, questionIds, and videoUrl |
| `questions.ts` | Question bank — Quiz 1.1 (order of operations), 1.2 (expressions with variables), 1.3 (simplifying) |
| `videos.ts` | **Video registry** — add video paths here when uploading |
| `shop.ts` | Shop items and `POINTS_PER_LESSON` constant |

## Adding Content

### Adding a video
1. Upload your `.mp4` to `/public/videos/`
2. Open `app/lib/videos.ts`
3. Set the path for the corresponding lesson:
   ```ts
   'lesson-1': '/videos/your-file.mp4',
   ```
The video page will automatically display it.

### Adding a new lesson
1. Add questions to `app/lib/questions.ts` following the existing pattern
2. Add the lesson to `app/lib/lessons.ts` with the question IDs
3. Add an entry to `app/lib/videos.ts`

### Changing points per lesson
Edit `POINTS_PER_LESSON` in `app/lib/shop.ts`.

## Points System
- Points are stored in `localStorage` under `numo-points`
- Earned once per lesson (tracked by `{lessonId}-points-earned`)
- Displayed at the top of the student dashboard
- Spendable in the shop on collectible items

## Tech Stack
- Next.js 16 (App Router, Turbopack)
- React 19
- Tailwind CSS v4
- TypeScript
- Runs on port 5000 (`npm run dev`)

## Localisation
All user-facing strings are in a `STRINGS` object inside each page component. Supports `en` and `ar` (RTL). Language is saved to `localStorage` under `numo-language`.
