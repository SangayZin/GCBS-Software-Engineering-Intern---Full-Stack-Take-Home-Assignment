# Quick-Post Content Aggregator

A full-stack web application that allows users to discover articles from the Dev.to community and bookmark their favorites. Built with Next.js, NextAuth.js for magic link authentication, and PostgreSQL with Prisma ORM.

## Features

- 🔐 **Magic Link Authentication** - Passwordless login via email
- 📚 **Article Discovery** - Browse latest articles from Dev.to API
- 🔖 **Personal Bookmarks** - Save and manage your favorite articles
- 👤 **User-Specific Content** - Each user has their own bookmark collection
- 📱 **Responsive Design** - Works seamlessly on desktop and mobile
- 🎨 **Modern UI** - Built with Tailwind CSS and shadcn/ui components

## How to Run Locally

1. **Clone the repository**
   \`\`\`bash
   git clone <your-repo-url>
   cd quick-post-aggregator
   \`\`\`

2. **Install dependencies**
   \`\`\`bash
   npm install
   \`\`\`

3. **Set up environment variables**
   \`\`\`bash
   cp .env.example .env.local
   \`\`\`
   
   Update `.env.local` with your actual values:
   - `DATABASE_URL`: Your PostgreSQL connection string
   - `NEXTAUTH_SECRET`: A random secret key for NextAuth.js
   - Email configuration (can use dummy values for development)

4. **Set up the database**
   \`\`\`bash
   # Generate Prisma client
   npm run db:generate
   
   # Push schema to database
   npm run db:push
   \`\`\`

5. **Run the development server**
   \`\`\`bash
   npm run dev
   \`\`\`

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Database Schema (ERD)

The application uses the following database schema:

### Tables and Relationships

- **User**: Stores user information (required by NextAuth.js)
- **Account**: OAuth account information (NextAuth.js)
- **Session**: User session data (NextAuth.js)
- **VerificationToken**: Email verification tokens (NextAuth.js)
- **Bookmark**: User's saved articles with relationship to User

### Key Relationships
- User → Bookmark (One-to-Many): Each user can have multiple bookmarks
- User → Session (One-to-Many): Each user can have multiple active sessions
- User → Account (One-to-Many): Each user can have multiple OAuth accounts

The Bookmark model includes:
- Reference to the user who saved it (`userId`)
- Original article data from Dev.to API
- Timestamp of when it was bookmarked
- Unique constraint on `userId + articleId` to prevent duplicate bookmarks

## Architectural Decisions & Trade-offs

### Authentication: Magic Link Strategy
**Why Magic Link?**
- **User Experience**: Eliminates password fatigue and forgotten password flows
- **Security**: No passwords to store, hash, or potentially leak
- **Simplicity**: Reduces authentication complexity for users

**Security Considerations:**
- Email account security becomes critical (if email is compromised, so is the account)
- Temporary tokens must be properly secured and have reasonable expiration times
- Email delivery reliability affects user access

**Implementation:**
- Used NextAuth.js Email Provider with Prisma adapter
- For development, magic links are logged to console instead of sent via email
- Production would require proper SMTP configuration

### Database & ORM: Prisma Choice
**Why Prisma?**
- **Type Safety**: Generates TypeScript types from schema
- **Developer Experience**: Excellent tooling and introspection
- **Migration Management**: Built-in migration system
- **NextAuth.js Integration**: Official adapter available

**Trade-offs:**
- **Bundle Size**: Adds to application bundle size
- **Learning Curve**: Requires understanding of Prisma-specific concepts
- **Vendor Lock-in**: Migration to other ORMs requires significant refactoring

**Schema Design Decisions:**
- Used `cuid()` for primary keys (better for distributed systems than auto-increment)
- Stored article data redundantly in Bookmark model (denormalization for performance)
- Added unique constraint on `userId + articleId` to prevent duplicate bookmarks

### Data Fetching Strategy
**Home Page (SSR):**
- Articles are fetched client-side for better user experience
- Allows for loading states and error handling
- Reduces initial page load time

**Bookmarks Page (Protected Route):**
- Server-side session validation for security
- Client-side data fetching for bookmarks with loading states
- Optimistic UI updates for better perceived performance

**API Design:**
- RESTful endpoints with proper HTTP status codes
- Session-based authentication for protected routes
- Proper error handling and user feedback

### UI/UX Decisions
**Component Library:** shadcn/ui + Tailwind CSS
- **Consistency**: Pre-built components ensure design consistency
- **Customization**: Tailwind allows for easy customization
- **Performance**: Utility-first CSS reduces bundle size

**Responsive Design:**
- Mobile-first approach with responsive grid layouts
- Touch-friendly button sizes and spacing
- Readable typography across all screen sizes

## AI Usage Log

### Database Schema Design
- **Tool**: ChatGPT
- **Prompt**: "Generate a Prisma schema for NextAuth.js with PostgreSQL, including User, Account, Session, and VerificationToken models, plus a custom Bookmark model that relates to User"
- **Usage**: Generated the initial schema structure, then manually refined field types and relationships

### Authentication Setup
- **Tool**: GitHub Copilot
- **Usage**: Auto-completed NextAuth.js configuration with Email provider and Prisma adapter
- **Manual Refinement**: Added custom sendVerificationRequest function for development logging

### API Route Implementation
- **Tool**: ChatGPT
- **Prompt**: "Create Next.js API routes for CRUD operations on bookmarks with session authentication using NextAuth.js and Prisma"
- **Usage**: Generated base structure for protected API routes, then customized error handling and validation

### Component Development
- **Tool**: GitHub Copilot
- **Usage**: Auto-completed React components with TypeScript types and Tailwind CSS classes
- **Manual Work**: Implemented custom logic for bookmark state management and optimistic UI updates

### Error Handling & Toast Notifications
- **Tool**: ChatGPT
- **Prompt**: "Add proper error handling and user feedback with toast notifications for bookmark operations"
- **Usage**: Integrated Sonner toast library and added comprehensive error handling

## Future Enhancements

- **Search & Filtering**: Add search functionality and tag-based filtering
- **Article Caching**: Implement caching for Dev.to API responses
- **Social Features**: Allow users to share bookmark collections
- **Reading Progress**: Track reading progress for bookmarked articles
- **Email Notifications**: Weekly digest of new articles based on user preferences
- **Offline Support**: PWA capabilities for offline bookmark access

## Technologies Used

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS, shadcn/ui components
- **Authentication**: NextAuth.js with Email provider
- **Database**: PostgreSQL with Prisma ORM
- **API Integration**: Dev.to Public API
- **Notifications**: Sonner toast library
- **Development**: ESLint, Prettier, Git

