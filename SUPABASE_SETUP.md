# Supabase Setup Guide

This guide will help you connect your API keys CRUD application to Supabase.

## Step 1: Create a Supabase Project

1. Go to [https://app.supabase.com](https://app.supabase.com)
2. Sign up or log in
3. Click "New Project"
4. Fill in your project details:
   - Name: `bhala-kusari` (or your preferred name)
   - Database Password: Choose a strong password
   - Region: Choose the closest region to your users
5. Click "Create new project" and wait for it to be set up

## Step 2: Get Your Supabase Credentials

1. In your Supabase project dashboard, go to **Settings** → **API**
2. You'll find:
   - **Project URL**: Copy this value
   - **anon/public key**: Copy this value

## Step 3: Create the Database Table

1. In your Supabase project dashboard, go to **SQL Editor**
2. Click "New query"
3. Copy and paste the contents of `supabase/schema.sql`
4. Click "Run" to execute the SQL

Alternatively, you can use the Table Editor:

1. Go to **Table Editor** → **New Table**
2. Name: `api_keys`
3. Add the following columns:
   - `id` (uuid, primary key, default: `gen_random_uuid()`)
   - `name` (text, not null)
   - `key` (text, not null, unique)
   - `created_at` (timestamptz, default: `now()`)
   - `last_used` (timestamptz, nullable)
   - `is_active` (boolean, default: `true`)

## Step 4: Configure Environment Variables

1. Create a `.env.local` file in the root of your project (if it doesn't exist)
2. Add the following variables:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

Replace `your_supabase_project_url` and `your_supabase_anon_key` with the values from Step 2.

**Important**: Never commit `.env.local` to version control. It's already in `.gitignore`.

## Step 5: Test the Connection

1. Start your development server:

   ```bash
   npm run dev
   ```

2. Navigate to `http://localhost:3000/dashboards`
3. Try creating a new API key
4. Check your Supabase dashboard → **Table Editor** → `api_keys` to see if the data was saved

## Troubleshooting

### Error: "Missing Supabase environment variables"

- Make sure your `.env.local` file exists in the project root
- Verify the variable names are exactly: `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- Restart your development server after adding/changing environment variables

### Error: "Failed to fetch API keys" or database errors

- Verify your Supabase project is active
- Check that the `api_keys` table exists in your database
- Verify Row Level Security (RLS) policies allow operations (the schema includes a permissive policy)
- Check the Supabase dashboard logs for more details

### API keys not appearing

- Check the browser console and server logs for errors
- Verify the table structure matches the schema
- Ensure the RLS policy is correctly set up

## Security Notes

- The current RLS policy allows all operations. In production, you should:
  - Implement proper authentication
  - Create user-specific RLS policies
  - Consider using the service role key for admin operations (server-side only)
  - Never expose the service role key in client-side code

## Next Steps

- Add user authentication to associate API keys with specific users
- Implement usage tracking to update the `last_used` field
- Add rate limiting and API key validation
- Set up proper RLS policies based on your authentication system
