# Supabase Setup — NaikLevelAI Access Control

## 1. Create a Supabase project

Create a project at Supabase, then copy the Project URL, publishable key, and service-role key.

## 2. Run the database migration

Open **SQL Editor** and run:

`supabase/migrations/20260810_material_access.sql`

This creates the `material_access` table, its RLS policy, and the private `payment-proofs` bucket.

## 3. Enable Google login

In Supabase, open **Authentication → Providers → Google**.

Create Google OAuth credentials and use this Google authorized redirect URI:

```text
https://YOUR_PROJECT_REF.supabase.co/auth/v1/callback
```

Paste the Google Client ID and Client Secret into the Supabase Google provider settings.

In **Authentication → URL Configuration**, add application redirects:

```text
http://localhost:3000/auth/callback
https://YOUR_DOMAIN/auth/callback
```

## 4. Configure environment variables

Copy `.env.example` to `.env.local` for local development. Add the same values to Vercel or the production host.

```text
NEXT_PUBLIC_SITE_URL=https://YOUR_DOMAIN
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=...
SUPABASE_SERVICE_ROLE_KEY=...
ADMIN_EMAILS=your-google-email@gmail.com
NEXT_PUBLIC_AI_STACK_PRICE=Rp49.000
```

`SUPABASE_SERVICE_ROLE_KEY` is server-only. Never prefix it with `NEXT_PUBLIC_`.

Multiple admin emails can be comma-separated.

## 5. Verify the flow

1. Open a material while logged out and confirm only the preview is delivered.
2. Login with Google; the three free guides should open in full.
3. Open `Build Your AI Stack`, scan QRIS, and upload a payment proof.
4. Login with an admin email and open `/admin/access`.
5. Approve the request, then refresh the learner page.
