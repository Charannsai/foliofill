# Folio - Portfolio Builder SaaS

A modern, domain-based portfolio builder with drag-and-drop functionality and hosted subdomains.

## Features

- **Domain-based Structure**: Choose from Full-Stack Developer, Data Scientist, and more
- **Drag & Drop Editor**: Reorder sections with smooth animations
- **Hosted Subdomains**: Get your portfolio at `username.folio.com`
- **Responsive Design**: Beautiful on all devices
- **Modern Tech Stack**: Next.js 15, TypeScript, Supabase, Tailwind CSS

## Getting Started

### Prerequisites

- Node.js 18+ 
- Supabase account

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd folio
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

Fill in your Supabase credentials in `.env.local`:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`

4. Set up the database:
   - Create a new Supabase project
   - Run the SQL from `lib/database-schema.sql` in the Supabase SQL editor

5. Start the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the application.

## Project Structure

```
folio/
├── app/                    # Next.js App Router
│   ├── (auth)/            # Authentication pages
│   ├── (dashboard)/       # Dashboard pages
│   ├── (marketing)/       # Marketing pages
│   ├── [username]/        # Public portfolio pages
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── ui/               # Base UI components
│   ├── dashboard/        # Dashboard-specific components
│   └── portfolio/        # Portfolio rendering components
├── lib/                  # Utilities and configurations
│   ├── supabase.ts      # Supabase client
│   ├── domains.ts       # Domain configurations
│   └── utils.ts         # Utility functions
└── types/               # TypeScript type definitions
```

## Domain Types

### Full-Stack Developer
- Hero section with profile and contact links
- Tech Stack organized by category (Frontend, Backend, Database)
- Projects with GitHub/demo links
- Experience timeline
- Contact information

### Data Scientist
- Hero section with professional links including Kaggle
- Skills & Tools section
- Data Projects with metrics
- Key Metrics display
- Publications & Blogs
- Contact with "Open to Roles" status

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

### Manual Deployment

```bash
npm run build
npm start
```

## Database Schema

The application uses the following main tables:
- `users` - User profiles and settings
- `portfolios` - Portfolio metadata
- `sections` - Portfolio sections
- `section_content` - Section content data (JSONB)
- `domains` - Available domain types
- `templates` - Portfolio templates (future feature)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is licensed under the MIT License.