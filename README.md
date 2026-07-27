# Oluyinka Abubakar - Portfolio Website

A modern, responsive portfolio website for a Lead Software Engineer, showcasing technical expertise, leadership experience, and professional achievements.

## Features

- 🎨 Modern, responsive design with dark/light theme toggle
- 📱 Mobile-first responsive layout
- ⚡ Fast performance with Vite build optimization
- 🔍 SEO optimized with react-helmet-async
- 📊 Dynamic content management
- 📝 Contact form with validation
- 🚀 Production-ready deployment configuration

## Tech Stack

### Frontend

- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **Shadcn/ui** component library
- **Wouter** for routing
- **TanStack Query** for state management
- **React Hook Form** with Zod validation
- **React Helmet Async** for SEO

### Backend

- **Express.js** with TypeScript
- **Drizzle ORM** for database operations
- **PostgreSQL** for data persistence
- **Zod** for validation

### Development

- **Vite** for build tooling
- **ESLint** and **Prettier** for code quality
- **TypeScript** for type safety

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- PostgreSQL (optional, uses in-memory storage by default)

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd portfolio-website
```

2. Install dependencies:

```bash
npm install
```

3. Set up environment variables:

```bash
cp .env.example .env
# Edit .env with your configuration
```

4. Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5000`

## Project Structure

```
├── client/                 # Frontend application
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── pages/         # Page components
│   │   ├── hooks/         # Custom hooks
│   │   └── lib/           # Utilities
├── server/                # Backend application
│   ├── routes.ts          # API routes
│   ├── storage.ts         # Data storage layer
│   └── index.ts           # Server entry point
├── shared/                # Shared types and schemas
└── vercel.json            # Deployment configuration
```

## Deployment

### Deploy to Vercel

1. Install Vercel CLI:

```bash
npm i -g vercel
```

2. Deploy:

```bash
vercel
```

3. Set environment variables in Vercel dashboard:
   - `DATABASE_URL` - PostgreSQL connection string
   - `NODE_ENV=production`

### Environment Variables

Set the following environment variables for production:

- `DATABASE_URL` - PostgreSQL connection string
- `NODE_ENV` - Set to "production"
- Any additional API keys as needed

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript type checking

### Adding New Sections

1. Create component in `client/src/components/sections/`
2. Add data types to `shared/schema.ts`
3. Update storage layer in `server/storage.ts`
4. Add API routes in `server/routes.ts`
5. Create page component in `client/src/pages/`
6. Add route to `client/src/App.tsx`

## SEO Optimization

The website includes comprehensive SEO features:

- Meta tags for description, keywords, and social media
- Open Graph tags for social sharing
- Twitter Card metadata
- Structured data (JSON-LD) for rich snippets
- Canonical URLs for each page
- Responsive meta viewport

## Performance Features

- Code splitting with dynamic imports
- Image optimization
- CSS minification
- Bundle size optimization
- Lazy loading for components
- Efficient caching strategies

## Browser Support

- Chrome (last 2 versions)
- Firefox (last 2 versions)
- Safari (last 2 versions)
- Edge (last 2 versions)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License - see LICENSE file for details
