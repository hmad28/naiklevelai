# NaikLevel AI Course Platform

Platform kursus/LMS ringan untuk NaikLevel AI. Aplikasi ini menangani katalog kelas, checkout QRIS manual, upload bukti bayar, verifikasi admin, akses materi, progress belajar, sertifikat, dan dashboard operasional.

## Tech Stack

- Next.js 16 App Router
- React 19
- Tailwind CSS v4
- PostgreSQL via Neon
- Drizzle ORM
- JWT session cookie dengan `jose`
- Password hashing dengan `bcryptjs`
- Vercel serverless functions + Vercel Cron

## Fitur Utama

- Public course landing page dengan learning path, katalog, trust section, testimonial, dan FAQ.
- Detail kelas dengan kurikulum, preview, mentor, tech stack, prerequisites, fasilitas, review, dan related courses.
- Auth register/login berbasis email dan password.
- Role guard untuk `student`, `instructor`, dan `admin`.
- Enrollment QRIS manual dengan nominal unik dan expiry.
- Upload bukti bayar dengan validasi tipe file dan ukuran.
- Admin approve/reject enrollment dengan audit log.
- Dashboard student, dashboard admin, laporan revenue, user list, dan audit log API.
- Cron endpoint untuk auto-expire pending payment.

## Local Setup

Install dependencies:

```bash
npm install
```

Copy env example:

```bash
cp .env.example .env.local
```

Isi value berikut:

```env
DATABASE_URL="postgresql://..."
AUTH_SECRET="change-me"
CRON_SECRET="change-me"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

Push schema ke Neon:

```bash
npm run db:push
```

Seed data awal:

```bash
npm run db:seed
```

Run development server:

```bash
npm run dev
```

## Default Seed Accounts

Jika tidak override env seed password:

```txt
Admin: admin@naiklevel.ai / NaikLevelAdmin123!
Student: student@naiklevel.ai / NaikLevelStudent123!
```

Ganti password sebelum production.

## Scripts

```bash
npm run dev          # start local dev server
npm run build        # production build
npm run start        # start production server
npm run lint         # eslint
npm run db:push      # sync schema to database
npm run db:generate  # generate drizzle migrations
npm run db:migrate   # run drizzle migrations
npm run db:seed      # seed initial data
```

## Deployment To Vercel

Project ini serverless-safe untuk Vercel:

- Route handlers berjalan sebagai serverless functions.
- Database memakai Neon serverless driver.
- Cron didefinisikan di `vercel.json`.

Set environment variables di Vercel:

```env
DATABASE_URL="postgresql://..."
AUTH_SECRET="strong-random-secret"
CRON_SECRET="strong-random-secret"
NEXT_PUBLIC_APP_URL="https://your-domain.vercel.app"
SEED_ADMIN_PASSWORD="strong-admin-password"
SEED_STUDENT_PASSWORD="strong-student-password"
```

Cron configured:

```json
{
  "path": "/api/cron/enrollments/expire",
  "schedule": "0 * * * *"
}
```

## Production Notes

- `.env.local` is intentionally ignored by git.
- Payment proof flow currently stores metadata/path. For real payment operations, connect object storage such as Cloudflare R2, Supabase Storage, or Vercel Blob for private signed URL access.
- Demo login route is disabled in production.
- Admin route is protected by signed JWT role guard in `src/proxy.ts`.

## Project Structure

```txt
src/app                 App Router pages and API routes
src/components          Shared UI and shell components
src/db                  Drizzle schema and Neon client
src/lib                 Auth, validation, mock display data
drizzle                 SQL migration snapshot
scripts                 Seed and local env helper scripts
public/images           Static images
```
