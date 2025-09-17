# Solution Assessment Platform

## Overview

This is a web-based solution assessment platform designed for educational and entrepreneurial skill evaluation. The application presents users with industry-specific business problems and uses AI to evaluate their proposed solutions with generous scoring and constructive feedback. Built as a full-stack application with React frontend and Express backend, it targets students, aspiring entrepreneurs, and working professionals looking to test their problem-solving abilities in a supportive, exhibition-friendly environment.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **UI Components**: Comprehensive component library based on Radix UI primitives with shadcn/ui styling
- **Styling**: Tailwind CSS with custom design tokens and CSS variables for theming
- **State Management**: React Hook Form for form validation with Zod schemas, TanStack Query for server state
- **Routing**: Wouter for lightweight client-side routing
- **Design System**: "New York" style variant with neutral base colors and extensive Radix UI component coverage

### Backend Architecture
- **Runtime**: Node.js with Express server
- **Language**: TypeScript with ES modules
- **API Design**: RESTful endpoints for problem retrieval and assessment submission
- **Storage**: In-memory storage implementation with interface for future database integration
- **Development**: Hot module replacement via Vite middleware in development mode

### Data Flow Pattern
- **Multi-step Form Flow**: Linear progression through user details → industry selection → problem solving → results
- **Local Storage Persistence**: User data and draft solutions persisted across page refreshes
- **AI Assessment Pipeline**: Solutions evaluated against structured criteria with generous scoring bias
- **Immediate Feedback Loop**: Real-time validation and instant AI-powered assessment results

### Assessment Logic
- **Scoring Criteria**: Seven weighted criteria including clarity, relevance, feasibility, innovation, impact, simplicity, and sustainability
- **Generous Scoring**: Minimum 60% baseline with encouragement-focused feedback approach
- **Industry-Specific Problems**: Curated question sets for Technology, Finance, MedTech, FinTech, Sustainability, Hospitality, Wellbeing, Education, and People Development sectors

### UI/UX Architecture
- **Progressive Disclosure**: Step-by-step interface with clear progress indication
- **Responsive Design**: Mobile-first approach with consistent spacing and typography
- **Accessibility**: Proper ARIA labels, keyboard navigation, and screen reader support
- **Toast Notifications**: User feedback system for actions and errors

## External Dependencies

### AI Integration
- **Groq API**: AI assessment service using OpenAI-compatible client for solution evaluation
- **Assessment Criteria**: Structured JSON-based scoring rubrics with generous guidance rules

### Database Integration
- **Drizzle ORM**: Type-safe database toolkit with PostgreSQL dialect configuration
- **Neon Database**: Serverless PostgreSQL provider via @neondatabase/serverless
- **Schema Management**: Centralized schema definitions with Zod validation integration

### Development Tools
- **Replit Integration**: Custom Vite plugins for development banner, cartographer, and runtime error overlay
- **TypeScript Configuration**: Strict mode with path mapping for clean imports
- **Build Pipeline**: ESBuild for server bundling, Vite for client optimization

### UI Dependencies
- **Radix UI**: Complete primitive component library for accessibility and behavior
- **Tailwind CSS**: Utility-first CSS framework with custom configuration
- **Lucide React**: Icon library for consistent visual elements
- **TanStack Query**: Server state management and caching
- **React Hook Form**: Form handling with Zod resolver integration

### Utility Libraries
- **date-fns**: Date manipulation and formatting
- **clsx/tailwind-merge**: Conditional CSS class composition
- **class-variance-authority**: Component variant management
- **nanoid**: Unique ID generation for client-side operations