# Ciak! Italiano

A gamified Italian course (level A1) with units inspired by Italian films and series.
Short lessons, interactive stories, listening practice and mistake review, all in one HTML file.

- `index.html`: English version (for English speakers)
- `pt/index.html`: Portuguese version (for Brazilian learners)

Open `index.html` in a browser to run it. Progress is saved in the browser.

## Cloud sync (Supabase)

Outside Claude (Vercel, the Median APK) the Profile tab lets learners sign in with email and password. Progress is then saved to Supabase and syncs across devices; it also stays in the browser/app as an offline copy.

- Supabase project: `ciak-italiano` (sa-east-1). URL and publishable key are set in `const SB={...}` in both HTML files. The publishable key is safe to ship in the page.
- Table `public.progress (user_id uuid pk -> auth.users, data jsonb, updated_at)` with row level security: each user can only read and write their own row.
- Email + password login needs no redirect links, so it works inside Median's Android WebView.

One-time setup in the Supabase dashboard: Authentication > Sign In / Providers > Email, turn **Confirm email** off and save. Otherwise new accounts must click a link in an email before they can sign in, and the free email sender only allows a few emails per hour.
