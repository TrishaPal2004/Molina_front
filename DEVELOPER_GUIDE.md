# Developer & Setup Guide - Molina TMS

## Quick Start

### Prerequisites
- Node.js v14+
- npm or yarn
- Git

### Installation (5 minutes)

```bash
# 1. Download the project
git clone https://github.com/TrishaPal2004/Molina_front.git
cd Molina_front

# 2. Navigate to the project directory (if not already there)
cd Molina_front

# 3. Install dependencies
npm install

# 4. Start the development server
npm start
```

The application will open automatically at `http://localhost:3000`

## Login

Use one of these test accounts:

```
ADMIN:
  Username: admin
  Password: admin123

DISPATCHER:
  Username: dispatcher
  Password: dispatcher123

SUPERVISOR:
  Username: supervisor
  Password: supervisor123
```

## Project Architecture

### Component Hierarchy

```
App (Main Router)
├── AuthProvider (Authentication Context)
│   └── AppProvider (Application State)
│       ├── Routes
│       │   ├── Login (Public)
│       │   └── ProtectedRoute
│       │       └── Layout
│       │           ├── Navigation
│       │           └── Page Components
```

### Context Structure

#### AuthContext.js
Manages user authentication and session
```javascript
- user: Current logged-in user object
- isAuthenticated: Boolean authentication state
- login(username, password): Login function
- logout(): Logout function
- checkAuth(): Check existing session
```

#### AppContext.js
Manages application data (employees, carriers, shippers, etc.)
```javascript
- employees: Array of employees
- carriers: Array of carriers
- shippers: Array of shippers
- messages: Array of messages
- loads: Array of loads
- Provides CRUD operations for each entity
```

## File Structure Explanation

### `/components`
Reusable React components used across pages
- `Navigation.js` - Main navigation sidebar and header
- `ProtectedRoute.js` - Route protection based on authentication and roles

### `/pages`
Page-level components organized by module

**Auth Pages** (`/Auth`)
- `Login.js` - Login form with demo credentials
- `Unauthorized.js` - 403 access denied page

**Dashboard** (`/Dashboard`)
- `Dashboard.js` - Main dashboard with statistics
- `Search.js` - Global search functionality

**Entity Management**
- Each module follows the pattern:
  - `EntityList.js` - Table view with search/filter
  - `EntityForm.js` - Create/edit form

### `/context`
Context API files for state management
- `AuthContext.js` - Authentication state
- `AppContext.js` - Application data state

### `/styles`
CSS files organized by page/component
- `Navigation.css`
- `Dashboard.css`
- `Management.css` (used by list pages)
- `Forms.css` (used by form pages)
- `Communication.css`
- `Reports.css`
- `AdminPanel.css`
- `Search.css`
- `Auth.css`

## Common Development Tasks

### Adding a New Feature

1. **Create the page component**
```javascript
// src/pages/NewFeature/NewFeature.js
import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import '../../styles/NewFeature.css';

export const NewFeature = () => {
  const { user } = useAuth();
  const { /* needed data */ } = useApp();
  
  return (
    <div>
      {/* Your component JSX */}
    </div>
  );
};
```

2. **Add styles**
```css
/* src/styles/NewFeature.css */
.new-feature {
  /* Your styles */
}
```

3. **Add routes in App.js**
```javascript
<Route
  path="/new-feature"
  element={
    <ProtectedRoute allowedRoles={['Administrator']}>
      <Layout>
        <NewFeature />
      </Layout>
    </ProtectedRoute>
  }
/>
```

4. **Add navigation menu item** (optional)
```javascript
// In Navigation.js menuItems array
{ path: '/new-feature', label: 'New Feature', icon: FiIconName, roles: ['Administrator'] }
```

### Adding a New Entity Type

Example: Adding a "Vehicles" management module

1. Create the pages:
```
src/pages/VehicleManagement/
├── VehicleList.js
└── VehicleForm.js
```

2. Update AppContext.js:
```javascript
// Add state
const [vehicles, setVehicles] = useState([...]);

// Add CRUD functions
const addVehicle = (vehicle) => { ... };
const updateVehicle = (id, updates) => { ... };
const deleteVehicle = (id) => { ... };
```

3. Create styles:
```
src/styles/VehicleManagement.css
```

4. Add routes and navigation

### Connecting to a Real Backend

1. **Create service files:**
```javascript
// src/services/employeeService.js
import axios from 'axios';

const API_URL = 'http://your-api.com/api';

export const employeeService = {
  getAll: () => axios.get(`${API_URL}/employees`),
  getById: (id) => axios.get(`${API_URL}/employees/${id}`),
  create: (data) => axios.post(`${API_URL}/employees`, data),
  update: (id, data) => axios.put(`${API_URL}/employees/${id}`, data),
  delete: (id) => axios.delete(`${API_URL}/employees/${id}`)
};
```

2. **Update AppContext to use services:**
```javascript
const addEmployee = async (employee) => {
  try {
    const response = await employeeService.create(employee);
    setEmployees([...employees, response.data]);
    return response.data;
  } catch (error) {
    console.error('Error adding employee:', error);
    throw error;
  }
};
```

3. **Handle loading and error states:**
```javascript
const [loading, setLoading] = useState(false);
const [error, setError] = useState(null);

useEffect(() => {
  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await employeeService.getAll();
      setEmployees(response.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
  fetchData();
}, []);
```

## Styling Guidelines

### Colors Used
```javascript
Primary Blue: #3498db
Dark Blue: #2c3e50
Light Gray: #ecf0f1
Text Gray: #7f8c8d
Success Green: #2ecc71
Warning Yellow: #f39c12
Danger Red: #e74c3c
```

### Component Patterns

**Cards:**
```css
.card {
  background: white;
  border-radius: 8px;
  padding: 1.5rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}
```

**Buttons:**
```css
.btn {
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 6px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-primary {
  background-color: #3498db;
  color: white;
}

.btn-primary:hover {
  background-color: #2980b9;
}
```

**Forms:**
```css
.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.form-group input,
.form-group select,
.form-group textarea {
  padding: 0.75rem;
  border: 2px solid #ecf0f1;
  border-radius: 6px;
  font-size: 1rem;
}

.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
  outline: none;
  border-color: #3498db;
  box-shadow: 0 0 0 3px rgba(52, 152, 219, 0.1);
}
```

## Testing

### Run tests:
```bash
npm test
```

### Common Testing Scenarios
1. Authentication flows
2. CRUD operations
3. Search and filtering
4. Role-based access
5. Form validation

## Debugging

### Browser DevTools
- Use React Developer Tools extension
- Check Application tab for localStorage (auth token)
- Use Console for error messages

### Common Issues

**"Can't resolve module"**
- Run `npm install <package-name>`
- Check import paths (they are case-sensitive on Linux)

**"Port 3000 already in use"**
```bash
# Use a different port
npm start -- --port 3001
```

**Styles not loading**
- Check CSS file path in import
- Verify CSS file exists in `/styles` directory
- Clear browser cache (Ctrl+Shift+Delete)

**Context not updating**
- Ensure you're using the hook correctly
- Check that component is wrapped in Provider
- Verify state update logic in reducer/context

## Performance Tips

1. **Lazy load components:**
```javascript
const Reports = React.lazy(() => import('./pages/Reports/Reports'));

<Suspense fallback={<div>Loading...</div>}>
  <Reports />
</Suspense>
```

2. **Memoize expensive computations:**
```javascript
const memoizedValue = useMemo(() => {
  return expensiveCalculation(data);
}, [data]);
```

3. **Use useCallback for functions:**
```javascript
const handleChange = useCallback((value) => {
  setSearchTerm(value);
}, []);
```

## Building for Production

```bash
# Create optimized build
npm run build

# Test production build locally
npm install -g serve
serve -s build
```

The build folder is ready for deployment to:
- Netlify
- Vercel
- AWS S3 + CloudFront
- Traditional web servers (nginx, Apache)

## Deployment

### Docker Deployment
```dockerfile
FROM node:14 AS builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=builder /app/build /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

### Environment Variables
Create a `.env` file:
```
REACT_APP_API_URL=http://your-api.com/api
REACT_APP_ENV=production
```

Use in code:
```javascript
const API_URL = process.env.REACT_APP_API_URL;
```

## Code Standards

### Naming Conventions
- Components: PascalCase (`Dashboard.js`)
- Functions/variables: camelCase (`handleSubmit`)
- CSS classes: kebab-case (`.table-container`)
- Constants: UPPER_SNAKE_CASE (`API_URL`)

### Comments
```javascript
// Single line comments for quick notes

/*
  Multi-line comments for
  complex logic explanations
*/

// TODO: Add feature XYZ
// FIXME: Bug in this logic
```

### File Organization
```
Component.js
├── Imports
├── Custom hooks
├── Component definition
├── Helper functions
├── Styles (if inline)
└── Export default
```

## Resources

- [React Documentation](https://react.dev)
- [React Router Guide](https://reactrouter.com)
- [Chart.js Documentation](https://www.chartjs.org)
- [React Icons](https://react-icons.github.io/react-icons)
- [Axios Documentation](https://axios-http.com)

## Support

- Check existing code examples
- Review component documentation
- Check browser console for errors
- Inspect element in DevTools
- Search GitHub issues

---

Happy coding! 🚀
