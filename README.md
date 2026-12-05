# Felt Need

Felt Need is a two-column desk. The left column is rose and is labeled **I felt**. The right column is slate and is labeled **I need**. A note has those two fields. The job `BOTH_LINES` files a sentence from the trim of the fields:

- **Both lines are filled.** only when both lines are non-empty after trimming.
- **One line is still open.** when either line is empty after trimming.

The desk does not diagnose a relationship and does not suggest what someone should say. The office flag is `bothEnabled`. When it is off, the job skips and leaves the stored sentence unchanged.

Website: https://imrandev.bd

## Features

- **Two fields.** Every note stores I felt and I need. Those are the only content fields.
- **Trim rule.** BOTH_LINES treats a line as filled only when text remains after trimming.
- **bothEnabled.** The office flag. Off means the job skips and leaves the stored sentence alone.
- **CSV.** Download your notes, or every note if your role may export the desk.
- **Roles.** ADMIN, STAFF, and USER. Staff cannot edit roles or delete users.
- **Journal.** A real public journal with drafts in the office and published posts on the site.
- **Notices.** An in-app notice when a note changes to both lines filled. No mail is sent.
- **Theme.** Day paper and Night slate, stored in the browser, with the two columns intact.

## Stack

Next.js 15 App Router, TypeScript, Tailwind CSS, ESLint, Prisma with SQLite at `prisma/dev.db`, bcryptjs password hashes, and jose HS256 sessions in an httpOnly cookie. Roles are ADMIN, STAFF, and USER. Staff cannot edit roles or delete users. Those limits are enforced in the server actions.

There is no Redis, no outbound email, no checkout, no file upload, and no live model. Background work is a database queue. Run it with `npm run jobs` or the **Run due jobs** button in the office.

## Setup

```bash
npm install
npx prisma migrate dev
npm run db:seed
npm run dev
```

Copy `.env.example` to `.env` if you start from a clean checkout. `JWT_SECRET` must be at least 32 characters. `DATABASE_URL` is `file:./dev.db`, which Prisma stores as `prisma/dev.db`.

## Scripts

- `npm run dev` starts the app.
- `npm run build` builds for production.
- `npm run lint` runs ESLint.
- `npm run jobs` processes due `BOTH_LINES` jobs.
- `npm run db:seed` resets demo content and checks the two filed sentences.

## Accounts

| Role | Email | Password |
| --- | --- | --- |
| ADMIN | admin@feltneed.test | Admin12345! |
| STAFF | staff@feltneed.test | Staff12345! |
| USER | user@feltneed.test | User12345! |

## Seed

Jonah Peck has two notes.

- 3 December 2026: “I felt unheard at dinner.” and “I need ten quiet minutes after work.” The filed sentence is “Both lines are filled.”
- 4 December 2026: “I felt quiet on the walk home.” and an empty need. The filed sentence is “One line is still open.”

`bothEnabled` starts on. The seed refuses to finish if either sentence is wrong, or if staff holds `users.delete` or `roles.write`.

## Pages

The public site includes the home page, about, how it works, columns, sentences, features, plans, journal, FAQ, contact, privacy, terms, disclaimer, and accessibility. The desk covers notes, the pair view, filled and open lists, a week, CSV export, notices, profile, and preferences. The office covers people, roles, permissions, jobs, audit, settings, the journal, messages, quotes, plans, and the media register.

Dark and light are toggled with Day paper and Night slate. The rose column stays on the left and the slate column stays on the right.

## Contact
Imran Ahmed
Email: me@imrandev.bd
GitHub: https://github.com/imranbru99
