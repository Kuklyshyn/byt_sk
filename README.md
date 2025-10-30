# Topbyt - Bezplatná inzercia na Slovensku

Bezplatná inzercia na Slovensku - moderná platforma pre predaj a kúpu nehnuteľností online. Inzeráty zdarma – Topbyt.sk. Postavená na Nuxt 3, zameraná na slovenský trh. Podobne ako OLX, umožňuje používateľom vytvárať účty cez Google autentifikáciu a pridávať inzeráty na nákup a predaj tovaru.

## 🚀 Features

- **Google OAuth Authentication** - Secure login with Google accounts
- **Advertisement Management** - Create, edit, and manage classified ads
- **Advanced Search & Filtering** - Search by category, location, price range
- **Image Upload** - Multiple image support with optimization
- **Slovak Localization** - Complete Slovak language support
- **Mobile Responsive** - Optimized for all devices
- **SEO Optimized** - Server-side rendering and structured data
- **GDPR Compliant** - Privacy policy and cookie consent

## 🛠 Tech Stack

- **Frontend**: Nuxt 3, Vue 3, TypeScript, Tailwind CSS
- **Backend**: Supabase (PostgreSQL, Auth, Storage, Real-time)
- **Authentication**: Supabase Auth with Google OAuth
- **Deployment**: Vercel/Netlify
- **Email**: Resend API

## 📋 Prerequisites

- Node.js 18+
- npm/yarn/pnpm
- Supabase account
- Google OAuth credentials
- Resend account (for emails)

## 🔧 Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Configuration

Copy the environment template:

```bash
cp .env.example .env
```

Update `.env` with your credentials:

```env
SUPABASE_URL=your_supabase_project_url
SUPABASE_ANON_KEY=your_supabase_anon_key
RESEND_API_KEY=your_resend_api_key
BASE_URL=http://localhost:3000
```

### 3. Database Setup

1. Create a new Supabase project
2. Apply database migrations:

```bash
# Install Supabase CLI
npm install -g supabase

# Login and link project
supabase login
supabase link --project-ref your-project-ref

# Apply migrations
supabase db push
```

3. Configure Google OAuth in Supabase Dashboard:
   - Go to Authentication → Providers → Google
   - Enable Google provider
   - Add your Google OAuth credentials
   - Set redirect URL: `http://localhost:3000/auth/callback`

### 4. Storage Configuration

Create the ad-images bucket in Supabase:

```sql
INSERT INTO storage.buckets (id, name, public)
VALUES ('ad-images', 'ad-images', true);
```

## 🚀 Development

Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run health-check` - Run system health checks
- `npm run pre-deploy` - Health check + production build
- `npm run type-check` - TypeScript type checking

## 🏗 Production Deployment

### Pre-Deployment Checklist

Run the health check to ensure everything is ready:

```bash
npm run health-check
```

This will verify:

- Environment variables
- Supabase connection
- Database schema
- File system integrity
- Build configuration

### Deployment Options

#### Option 1: Vercel (Recommended)

1. **Install Vercel CLI**:

```bash
npm i -g vercel
```

2. **Deploy**:

```bash
npm run deploy:vercel
```

3. **Configure Environment Variables** in Vercel dashboard:
   - `SUPABASE_URL`
   - `SUPABASE_ANON_KEY`
   - `RESEND_API_KEY`
   - `BASE_URL`

#### Option 2: Netlify

1. **Install Netlify CLI**:

```bash
npm i -g netlify-cli
```

2. **Deploy**:

```bash
npm run deploy:netlify
```

3. **Configure Environment Variables** in Netlify dashboard

### Production Environment Setup

1. **Create Production Supabase Project**
2. **Apply Database Migrations**
3. **Configure Google OAuth** with production URLs
4. **Set up Custom Domain**
5. **Configure SSL Certificate**

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions.

## 📁 Project Structure

```
├── app/                    # App configuration
├── assets/                 # Static assets
├── components/             # Vue components
│   ├── ads/               # Advertisement components
│   ├── forms/             # Form components
│   ├── layout/            # Layout components
│   └── ui/                # UI components
├── composables/           # Vue composables
├── layouts/               # Nuxt layouts
├── middleware/            # Route middleware
├── pages/                 # Application pages
├── plugins/               # Nuxt plugins
├── public/                # Public static files
├── server/                # Server-side code
├── supabase/              # Database migrations
├── types/                 # TypeScript types
└── utils/                 # Utility functions
```

## 🔒 Security Features

- **Row Level Security (RLS)** on all database tables
- **Input validation** and sanitization
- **XSS protection** with DOMPurify
- **CSRF protection** built-in
- **Secure headers** configured
- **File upload validation**

## 🌍 Localization

The application is fully localized for Slovak users:

- Slovak language interface
- Euro (€) currency
- Slovak date format (DD.MM.YYYY)
- Slovak regions and cities
- Slovak categories

## 📊 SEO & Performance

- **Server-Side Rendering (SSR)**
- **Dynamic meta tags**
- **Structured data (JSON-LD)**
- **Automatic sitemap generation**
- **Image optimization**
- **Core Web Vitals optimized**

## 🧪 Testing

### Manual Testing

Use the integration test checklist:

- See [integration-test.md](./integration-test.md)

### Health Checks

Run comprehensive system health checks:

```bash
npm run health-check
```

## 📚 Documentation

- [Deployment Guide](./DEPLOYMENT.md) - Complete deployment instructions
- [Production Readiness](./PRODUCTION_READINESS.md) - Production checklist
- [Integration Tests](./integration-test.md) - Testing checklist
- [Supabase Setup](./supabase/README.md) - Database configuration

## 🐛 Troubleshooting

### Common Issues

1. **Build Errors**

   - Check Node.js version (18+)
   - Clear `.nuxt` and `node_modules`
   - Run `npm install` again

2. **Supabase Connection Issues**

   - Verify environment variables
   - Check Supabase project status
   - Ensure RLS policies are correct

3. **Authentication Problems**
   - Verify Google OAuth configuration
   - Check redirect URLs
   - Ensure site URL is correct

### Getting Help

- Check the [Issues](https://github.com/your-repo/issues) page
- Review [Supabase Documentation](https://supabase.com/docs)
- Consult [Nuxt 3 Documentation](https://nuxt.com/docs)

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and health checks
5. Submit a pull request

## 📞 Support

For support and questions:

- Email: support@topbyt.sk
- Documentation: [DEPLOYMENT.md](./DEPLOYMENT.md)
- Health Check: `npm run health-check`
