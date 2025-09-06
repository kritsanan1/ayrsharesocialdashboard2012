# Ayrshare Social Dashboard

## Overview

This is a modern social media management dashboard built with React 18 and Vite. The application enables users to create, schedule, and manage social media posts across multiple platforms through integration with the Ayrshare Social Media API. The dashboard provides a comprehensive interface for social media content management, analytics visualization, and media handling with support for platforms including Twitter/X, Instagram, Facebook, LinkedIn, YouTube, and Google Business Profile.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The application follows a modern React architecture with the following key decisions:

**Component Structure**: Utilizes a component-based architecture with reusable UI components stored in the `components/` directory and page-level components in `pages/`. This separation provides modularity and maintainability.

**State Management**: Implements Redux Toolkit for global state management, chosen for its simplified Redux setup and efficient handling of complex application state, particularly important for managing social media posts, user authentication, and API responses.

**Routing**: Uses React Router v6 for declarative client-side routing, providing a smooth single-page application experience with hash-link support for internal navigation.

**Styling Strategy**: Adopts TailwindCSS with a utility-first approach, extended with custom CSS variables for theming. The design system includes:
- Dark mode support with CSS custom properties
- Responsive design through Tailwind's mobile-first approach
- Custom color palette focused on violet/purple branding
- Component styling through class-variance-authority for consistent design patterns

**Build System**: Leverages Vite for development and build processes, chosen for its fast hot module replacement and optimized production builds. TypeScript paths are configured through vite-tsconfig-paths for clean imports.

### Data Management
**Form Handling**: React Hook Form is used for efficient form management with minimal re-renders, crucial for post creation and editing workflows.

**Media Processing**: Custom media service handles file uploads, base64 conversion, and media library management with local caching strategies.

**Date Management**: date-fns library provides comprehensive date manipulation for scheduling and analytics features.

### UI/UX Architecture
**Animation System**: Framer Motion provides smooth animations and transitions, enhancing user experience during post creation and navigation.

**Icon System**: Lucide React supplies a comprehensive icon library with consistent styling across the application.

**Data Visualization**: Integration of both D3.js and Recharts provides flexible options for analytics dashboards and social media performance metrics.

**Component Library**: Radix UI primitives ensure accessibility compliance and consistent behavior for complex UI components.

### Error Handling and Testing
**Testing Framework**: Jest and React Testing Library provide comprehensive testing capabilities for components and user interactions.

**API Error Management**: Axios handles HTTP requests with built-in error handling and response interceptors.

## External Dependencies

### Core Social Media Integration
**Ayrshare API**: Primary integration through the `social-media-api` package (v1.2.6) provides unified access to multiple social media platforms. The service layer abstracts API interactions and handles authentication, post creation, scheduling, and media uploads.

### Authentication
The application requires an Ayrshare API key configured through environment variables (`VITE_AYRSHARE_API_KEY`) for accessing social media posting capabilities.

### Development Tools
**Rocket Deployment**: Integration with Rocket.new platform for deployment and hosting, as evidenced by the rocket-web.js script inclusion.

**Environment Configuration**: Uses dotenv for environment variable management in development.

### Browser APIs
**File API**: Utilizes native browser FileReader API for media file processing and base64 conversion.

**Local Storage**: Likely used for caching user preferences and session data (implied by Redux setup).

The architecture prioritizes developer experience with fast development cycles, type safety through JSConfig, and modern React patterns while maintaining a clean separation of concerns between UI components, business logic, and external service integration.