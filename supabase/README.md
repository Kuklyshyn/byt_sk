# Supabase Database Setup for Topbyt

This directory contains the database schema and configuration for the Topbyt application.

## Database Schema

The database consists of the following main tables:

### Core Tables

1. **profiles** - User profile information (extends auth.users)

   - Stores user details like name, email, phone, location
   - Automatically created when users sign up via Google OAuth

2. **ads** - Advertisement listings

   - Contains all advertisement data (title, description, price, category, location, images)
   - Includes status tracking (ACTIVE, SOLD, EXPIRED, DELETED)
   - Auto-expires after 30 days

3. **contacts** - Buyer-seller interaction tracking
   - Logs when buyers contact sellers about ads
   - Prevents duplicate contacts

### Reference Tables

4. **categories** - Topbyt categories

   - Hierarchical category structure with parent-child relationships
   - Includes main categories and subcategories

5. **regions** - Slovak regions and cities
   - Contains all Slovak regions (kraje) and major cities
   - Hierarchical structure for location filtering

## Migrations

The migrations are numbered and should be run in order:

1. `20241002000001_initial_schema.sql` - Creates core tables and indexes
2. `20241002000002_rls_policies.sql` - Sets up Row Level Security policies
3. `20241002000003_seed_data.sql` - Inserts Slovak categories and regions
4. `20241002000004_profile_trigger.sql` - Creates automatic profile creation triggers

## Security

- **Row Level Security (RLS)** is enabled on all tables
- Users can only access their own data (profiles, ads, contacts)
- Public data (active ads, categories, regions) is accessible to everyone
- Authentication is required for creating/modifying data

## Google OAuth Setup

To configure Google OAuth in Supabase:

1. Go to Supabase Dashboard → Authentication → Providers
2. Enable Google provider
3. Add your Google OAuth credentials:
   - Client ID
   - Client Secret
4. Set redirect URLs:
   - Development: `http://localhost:3000/auth/callback`
   - Production: `https://yourdomain.com/auth/callback`

## Local Development

For local development with Supabase CLI:

```bash
# Start local Supabase
supabase start

# Apply migrations
supabase db reset

# Generate types
supabase gen types typescript --local > types/supabase.ts
```

## Data Structure Examples

### Categories

- Elektronika → Mobily a tablety, Počítače, TV/Audio/Video
- Oblečenie a móda → Dámske, Pánske, Detské, Obuv
- Dom a záhrada
- Auto-moto
- And more...

### Regions

- Bratislavský kraj → Bratislava, Pezinok, Senec
- Trnavský kraj → Trnava, Senica
- Trenčiansky kraj → Trenčín, Prievidza
- And all other Slovak regions...

## Environment Variables

Make sure to set these in your `.env` file:

```env
SUPABASE_URL=your_supabase_project_url
SUPABASE_ANON_KEY=your_supabase_anon_key
```
