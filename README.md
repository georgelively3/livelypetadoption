# Lively Pet Adoption

A comprehensive Angular web application for pet adoption, connecting loving families with pets in need of homes.

## Features

### 🏠 **Home Page**
- Hero section with inspiring messaging
- Featured pets showcase
- Statistics about successful adoptions
- Step-by-step adoption process guide

### 🐕 **Pet Management**
- **Pet Listing**: Browse all available pets with advanced filtering
- **Pet Details**: View detailed information, photos, and characteristics
- **Favorites**: Save pets you're interested in adopting
- **Search & Filter**: Filter by type (dog/cat), age, breed, size, energy level, and compatibility

### 👤 **User Profiles**
- Create and manage user profiles
- Store housing information and pet experience
- Pre-fill adoption applications with profile data

### 📋 **Adoption Applications**
- Comprehensive adoption application form
- Reference collection and verification
- Housing and lifestyle compatibility assessment
- Application status tracking

### 💝 **User Experience**
- Responsive design works on all devices
- Intuitive navigation and user-friendly interface
- Heart icons for favoriting pets
- Bootstrap styling with custom theme

## Technology Stack

- **Frontend**: Angular 17 with standalone components
- **Styling**: Bootstrap 5 + Custom SCSS
- **Icons**: Font Awesome
- **State Management**: RxJS Observables
- **Forms**: Reactive Forms with validation
- **Development**: Angular CLI, TypeScript

## Project Structure

```
src/
├── app/
│   ├── components/          # Feature components
│   │   ├── home/           # Homepage component
│   │   ├── pet-list/       # Pet browsing and filtering
│   │   ├── pet-detail/     # Individual pet details
│   │   ├── profile/        # User profile management
│   │   ├── favorites/      # Saved favorite pets
│   │   └── adoption-application/ # Adoption forms
│   ├── services/           # Business logic services
│   │   ├── pet.service.ts      # Pet data management
│   │   ├── user.service.ts     # User profile management
│   │   └── adoption.service.ts # Adoption applications
│   ├── models/             # TypeScript interfaces
│   │   └── models.ts       # Pet, User, Application models
│   ├── app.component.ts    # Root component with navigation
│   └── app.routes.ts       # Routing configuration
├── assets/                 # Static assets (placeholder for pet photos)
├── styles.scss            # Global styles and theme
└── index.html             # Application entry point
```

## Getting Started

### Prerequisites
- Node.js (v20.14.0 or higher)
- npm (v10.7.0 or higher)

### Installation & Development

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm start
   ```
   The application will be available at `http://localhost:4200`

3. **Build for Production**
   ```bash
   npm run build
   ```

### Available Scripts

- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run unit tests
- `npm run lint` - Run linting

## Data Management

Currently, the application uses **mock data** stored in local services for development purposes. In a production environment, these would be replaced with:

- **Backend API**: RESTful endpoints for CRUD operations
- **Database**: H2 (development) / PostgreSQL (production)
- **Authentication**: User authentication and authorization
- **File Storage**: Image upload and management for pet photos

### Mock Data Features
- 6 sample pets (dogs and cats) with realistic information
- Local storage for user profiles and favorites
- Simulated adoption application processing

## Pet Data Model

Each pet includes:
- Basic info (name, type, breed, age, gender, size, color)
- Health status (vaccinated, spayed/neutered)
- Compatibility (good with kids/pets)
- Multiple photos and detailed descriptions
- Adoption fee and availability status

## User Experience Features

### Responsive Design
- Mobile-first approach
- Bootstrap grid system
- Touch-friendly interface

### Accessibility
- Semantic HTML structure
- ARIA labels and descriptions
- Keyboard navigation support

### Performance
- Lazy loading components
- Optimized bundle sizes
- Fast development server

## Future Enhancements

### Backend Integration
- Real database with H2/PostgreSQL
- RESTful API endpoints
- User authentication system
- Admin panel for pet management

### Advanced Features
- Email notifications for applications
- Payment processing for adoption fees
- Appointment scheduling system
- Pet matching algorithms
- Social sharing functionality

### Enhanced UX
- Advanced search with location
- Virtual pet meet-and-greets
- Application status dashboard
- Pet care resources and guides

## Development Notes

### Component Architecture
- **Standalone Components**: Using Angular 17's standalone component features
- **Service-Based**: Business logic separated into dedicated services
- **Reactive Forms**: Form validation and state management
- **Type Safety**: Full TypeScript integration with interfaces

### Styling Approach
- **Custom Theme**: Brand colors and consistent design system
- **Component Styles**: Scoped styling for each component
- **Utility Classes**: Bootstrap utilities for rapid development

### Data Flow
- **Observable Pattern**: RxJS for state management
- **Local Storage**: Persistence for favorites and user data
- **Mock Services**: Simulated backend responses

## Contributing

When extending this application:

1. Follow the existing component structure
2. Use TypeScript interfaces for all data models
3. Implement proper form validation
4. Add responsive design considerations
5. Include error handling and loading states

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

---

**Note**: This application uses placeholder images from Unsplash for demonstration purposes. In a production environment, actual pet photos would be uploaded and managed through a proper media management system.