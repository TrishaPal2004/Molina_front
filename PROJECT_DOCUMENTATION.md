# Molina Transportation Management System (TMS)

A comprehensive web-based Transportation Management System built with React, designed to streamline logistics operations for dispatchers, carriers, shippers, and administrators.

## 🚀 Features

### 1. **Employee Management**
- Register and manage employee information
- Roles: Administrator, Dispatcher, Supervisor
- Track employee details (name, contact, email, status)
- Activity history tracking
- Role-based access control

### 2. **Carrier Management**
- Complete carrier database with:
  - Company information (MC Number, DOT Number)
  - Equipment types (Dry Van, Reefer, Flatbed, Tank, Specialized)
  - Contact details and address
  - Internal notes
  - Document management
  - Active/Inactive status

### 3. **Shipper Management**
- Shipper information repository with:
  - Company name and primary contact
  - Contact details and address
  - Special requirements and notes
  - Load history and interaction tracking
  - Easy access to shipper records

### 4. **Communication System**
- Internal messaging between team members
- Message threads and conversation history
- Send messages to active employees
- Real-time notifications
- Message organization and search
- Reply functionality

### 5. **Reporting & Analytics**
- **Charts and Reports** (Dispatcher & Admin Only)
  - Load status distribution (Booked, In Transit, Delivered)
  - Revenue trends and analysis
  - Commission tracking
  - Dispatcher performance metrics
  - Load summary reports
  - Key performance indicators

### 6. **Administrative Panel** (Admin Only)
- **Users & Permissions Management**
  - View all users with roles
  - Control user permissions
  - Manage role-based access
  
- **Database Management**
  - Quick statistics on all recordsBackup and export functionality
  - Database status monitoring
  
- **System Activity Log**
  - Monitor all system activities
  - User login tracking
  - Record creation/modification history
  
- **System Settings**
  - Configure system parameters
  - Email notifications management
  - Auto-backup settings
  - Session timeout configuration

### 7. **Dashboard**
- Personalized dashboard based on user role
- Quick statistics overview
- Performance metrics
- Recent loads summary
- Quick action buttons
- One-click access to frequently used features

### 8. **Global Search**
- Search across all data
- Find employees, carriers, shippers instantly
- Search by name, email, phone, ID
- One-click direct access to records
- Fast and intuitive interface

## 🔐 Role-Based Access Control

### Administrator
- Full system access
- Manage employees
- View all data
- Access admin panel
- Generate reports
- System configuration

### Dispatcher
- Dashboard access
- Manage carriers and shippers
- Create and manage loads
- Access communication
- View reports
- Manage assignments

### Supervisor
- Dashboard access
- View reports (limited)
- Communication access
- Monitoring capabilities

## 🛠️ Tech Stack

- **Frontend**: React 19.2.3
- **Routing**: React Router DOM
- **State Management**: Context API
- **Charts**: Chart.js & React-ChartJS-2
- **UI Icons**: React Icons (Feather)
- **HTTP Client**: Axios
- **Date Library**: date-fns
- **Utilities**: UUID

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Setup

```bash
# Clone the repository
git clone https://github.com/TrishaPal2004/Molina_front.git
cd Molina_front

# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build
```

## 🚀 Getting Started

### Demo Credentials

The system includes demo accounts for testing:

| Role | Username | Password |
|------|----------|----------|
| Administrator | admin | admin123 |
| Dispatcher | dispatcher | dispatcher123 |
| Supervisor | supervisor | supervisor123 |

### First Steps

1. Start the development server: `npm start`
2. Open browser to `http://localhost:3000`
3. Login with one of the demo credentials above
4. Explore the available features based on your role

## 📁 Project Structure

```
src/
├── components/           # Reusable components
│   ├── Navigation.js
│   └── ProtectedRoute.js
├── context/             # State management
│   ├── AuthContext.js
│   └── AppContext.js
├── pages/               # Page components
│   ├── Auth/
│   │   ├── Login.js
│   │   └── Unauthorized.js
│   ├── Dashboard/
│   │   ├── Dashboard.js
│   │   └── Search.js
│   ├── EmployeeManagement/
│   │   ├── EmployeeList.js
│   │   └── EmployeeForm.js
│   ├── CarrierManagement/
│   │   ├── CarrierList.js
│   │   └── CarrierForm.js
│   ├── ShipperManagement/
│   │   ├── ShipperList.js
│   │   └── ShipperForm.js
│   ├── Communication/
│   │   └── Communication.js
│   ├── Reports/
│   │   └── Reports.js
│   └── AdminPanel/
│       └── AdminPanel.js
├── services/            # API services
├── styles/              # CSS styles
├── utils/               # Utility functions
├── assets/              # Images and assets
├── App.js               # Main app component
└── index.js             # Entry point
```

## 🎨 Styling

The application uses a modern, responsive design with:
- Color scheme: Blues, greens, and neutral tones
- Responsive grid layouts
- Mobile-friendly design
- Smooth transitions and animations
- Consistent UI patterns

### CSS Files
- `Navigation.css` - Navigation and sidebar styles
- `Auth.css` - Authentication pages styling
- `Dashboard.css` - Dashboard layout
- `Management.css` - List views for entities
- `Forms.css` - Form styling
- `Communication.css` - Messaging interface
- `Reports.css` - Charts and reports styling
- `AdminPanel.css` - Admin panel styling
- `Search.css` - Global search styling

## 💾 Data Management

The application uses **Context API** for state management with mock data:
- Employees data stored in AuthContext and AppContext
- Carriers and Shippers managed in AppContext
- Messages system with timestamp tracking
- Loads with status tracking
- Real-time data updates

### Data Structures

**Employee**
```javascript
{
  id, fullName, role, phone, email, username, password, status, createdAt
}
```

**Carrier**
```javascript
{
  id, companyName, mcNumber, dotNumber, address, phone, email,
  equipmentType[], status, internalNotes, documents, createdAt
}
```

**Shipper**
```javascript
{
  id, shipperName, primaryContact, phone, email, address,
  specialRequirements, notes, createdAt
}
```

**Message**
```javascript
{
  id, from, to, subject, body, timestamp, read, relatedEntity
}
```

## ✨ Key Features Highlights

### Search Functionality
- Global search across all entities
- Case-insensitive search
- Multiple filter options
- Direct access to records

### Communication System
- Send messages to team members
- Threading and conversation history
- Unread message indicators
- Quick reply functionality

### Analytics & Reports
- Visual data representation with charts
- Revenue and commission tracking
- Performance metrics by dispatcher
- Load status distribution
- Exportable reports

### Admin Controls
- Complete user management
- Permission assignment
- System activity monitoring
- Database management tools
- Configuration options

## 🔄 Workflow

### Typical User Journeys

**Dispatcher Workflow:**
1. Login to dashboard
2. View quick statistics
3. Manage carriers and shippers
4. Send communication messages
5. View performance reports
6. Manage load assignments

**Administrator Workflow:**
1. Access dashboard
2. Manage employee accounts
3. Monitor system activity
4. Configure system settings
5. View comprehensive reports
6. Control database

## 🌐 Responsive Design

The application is fully responsive and works on:
- Desktop (1024px and above)
- Tablet (768px to 1023px)
- Mobile (below 768px)

## 🚨 Security Features

- Role-based access control (RBAC)
- Protected routes with authentication checks
- User session management
- Password management (demo only)
- Secure navigation

## 📊 Performance

- Optimized bundle size (155 KB gzipped)
- Lazy loading of components
- Efficient state management
- Responsive UI with smooth animations

## 🐛 Troubleshooting

### Port Already in Use
```bash
npm start -- --port 3001
```

### Clear Cache
```bash
npm cache clean --force
rm -rf node_modules
npm install
```

### Build Errors
```bash
# Check for missing dependencies
npm audit

# Fix dependencies
npm audit fix
```

## 📝 Available Scripts

```bash
npm start       # Start development server
npm build       # Create production build
npm test        # Run tests
npm eject       # Expose config (one-way operation)
```

## 🤝 Contributing

Contributions are welcome! Please follow these steps:
1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📄 License

This project is licensed under the MIT License - see LICENSE file for details.

## 📞 Support

For support and questions:
- Create an issue on GitHub
- Check the documentation
- Review error messages in browser console

## 🎯 Future Enhancements

- Backend API integration
- Real-time notifications
- Advanced filtering and sorting
- Custom report builder
- Mobile app version
- Payment processing
- GPS tracking
- Automated workflows
- Integration with third-party services

## 🙏 Acknowledgments

- React community
- Chart.js developers
- React Icons contributors
- All contributors

---

**Version**: 0.1.0  
**Last Updated**: February 2026  
**Author**: Trisha Pal

For more information, visit the [GitHub repository](https://github.com/TrishaPal2004/Molina_front)
