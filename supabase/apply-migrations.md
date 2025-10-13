# How to Apply Database Migrations

## Option 1: Using Supabase Dashboard (Recommended for existing project)

1. Go to your Supabase project dashboard
2. Navigate to SQL Editor
3. Copy and paste each migration file content in order:
   - `20241002000001_initial_schema.sql`
   - `20241002000002_rls_policies.sql`
   - `20241002000003_seed_data.sql`
   - `20241002000004_profile_trigger.sql`
4. Run each migration by clicking "Run"

## Option 2: Using Supabase CLI (For local development)

```bash
# Initialize Supabase in your project (if not already done)
supabase init

# Link to your remote project
supabase link --project-ref your-project-id

# Apply migrations
supabase db push

# Or reset and apply all migrations
supabase db reset
```

## Option 3: Manual SQL Execution

Connect to your Supabase database using any PostgreSQL client and execute the migration files in order.

## Verification

After applying migrations, verify the setup:

1. Check that all tables exist: `profiles`, `ads`, `contacts`, `categories`, `regions`
2. Verify RLS policies are active
3. Test that categories and regions data is populated
4. Confirm triggers are working by creating a test user

## Google OAuth Configuration

Don't forget to configure Google OAuth in Supabase Dashboard:

1. Authentication → Providers → Google
2. Enable and add your Google OAuth credentials
3. Set proper redirect URLs for your domain
