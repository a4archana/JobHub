# Frontend Documentation

## Getting Started

### Installation
```bash
cd frontend
npm install
npm run dev
```

## Project Structure

### Pages
- **HomePage** - Landing page with search and features
- **LoginPage** - User login with validation
- **RegisterPage** - New user registration
- **JobsPage** - Browse and filter jobs
- **JobDetailsPage** - Single job details with application
- **ApplicationsPage** - Job seeker's applications tracker
- **RecruiterDashboardPage** - Recruiter's main dashboard
- **CreateJobPage** - Create/edit job postings
- **AdminDashboardPage** - Admin user management

### Components
- **Header** - Navigation bar with auth status
- **Footer** - Footer with links
- **ProtectedRoute** - Route protection wrapper
- **JobCard** - Job listing card

### Services
All API calls are centralized in `/services`:
- `authService` - Authentication
- `jobService` - Job operations
- `applicationService` - Applications
- `userService` - User management

### Context & Hooks
- **AuthContext** - Global authentication state
- **useAuth** - Hook to access auth context

### Utils
- `helpers.js` - Formatting and utility functions
- `validation.js` - Zod schemas for form validation

## Form Validation

Using React Hook Form + Zod:
```jsx
const { register, handleSubmit, errors } = useForm({
  resolver: zodResolver(schema),
});
```

## API Integration

All API calls use Axios with automatic token injection:
```javascript
const response = await jobService.getAllJobs({ 
  search: 'developer',
  page: 1 
});
```

## State Management

Using React Context API for authentication:
```javascript
const { user, token, isAuthenticated, login, logout } = useAuth();
```

## Styling

Using Tailwind CSS with custom configurations:
- Primary color: `#3B82F6` (blue)
- Custom animations in `index.css`
- Responsive breakpoints: sm, md, lg

## Features

### Authentication Flow
1. Register → Login → Dashboard
2. Automatic token refresh
3. Protected routes with role-based access

### Job Listing
- Search, filter, sort
- Pagination
- View details and apply

### Application Tracking
- Track status changes
- View feedback from recruiters
- Interview scheduling

### Recruiter Features
- Post jobs with skills/benefits
- Manage applicants
- Update application status

### Admin Features
- View all users
- Manage user status
- Platform statistics

## Best Practices

1. **API Calls** - Always use services layer
2. **Forms** - Use React Hook Form with Zod validation
3. **Errors** - Show toast notifications
4. **Loading** - Display loading states
5. **Auth** - Check tokens before API calls
6. **Responsive** - Test on mobile devices

## Troubleshooting

### API Connection Issues
- Check backend is running on port 5000
- Verify proxy in vite.config.js
- Check CORS settings in backend

### Authentication Issues
- Clear localStorage if token issues
- Check JWT secret matches
- Verify token expiry

### Build Issues
- Clear node_modules and reinstall
- Check Node version (v14+)
- Verify all dependencies installed
