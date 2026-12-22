# Supabase setup for Nexora

This folder contains the first database/security migration for Nexora.

## What it creates

- `profiles`: one profile per authenticated user, with a protected `user` or `admin` role.
- `games`: game catalogue records with draft, published, and archived states.
- Row Level Security (RLS): visitors can read published games; only an administrator can manage games or read all profiles.
- A database trigger that creates a profile when a user signs up.

## Setup (free-tier friendly)

1. Create a Supabase project at https://supabase.com/dashboard.
2. Open **SQL Editor** in the Supabase project.
3. Open `supabase/schema.sql` from this repository, copy the entire file, and run it in the SQL Editor.
4. In Supabase, open **Authentication -> Users** and create your owner account, or use the future Nexora sign-in screen once it is connected.
5. In SQL Editor, run the admin-promotion statement at the bottom of `schema.sql`, replacing `YOUR_LOGIN_EMAIL` with the exact email used for your owner account.
6. Keep the project URL and anon/publishable key for the next integration step. Never put a service-role key in browser code or share it in chat.

## Important

- The schema does not create a public sign-up page or a working admin dashboard by itself.
- The dashboard will be connected only after the project credentials are configured as server/client environment variables in Vercel.
- Do not disable Row Level Security and do not expose the service-role key.
- Public game records are only visible when `status = 'published'`.
- Admin privileges are assigned in the database by the project owner; a normal account cannot grant itself admin access.

## Next integration milestone

Connect Supabase Auth to the Nexora application, add a protected `/admin` route, and build game management actions (create, edit, publish, archive, delete) against the secured `games` table.
