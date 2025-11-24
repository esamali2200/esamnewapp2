# Zliten Medical Center - Patient Management System

A comprehensive web-based patient management system designed for Zliten Medical Center to manage surgical patients, operations, and medical records efficiently.

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![Node](https://img.shields.io/badge/node-%3E%3D14.0.0-brightgreen.svg)
![License](https://img.shields.io/badge/license-ISC-green.svg)

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [Configuration](#configuration)9*-
- [Usage](#usage)
- [Security Features](#security-features)
- [API Routes](#api-routes)
- [Database Schema](#database-schema)
- [Contributing](#contributing)
- [Future Enhancements](#future-enhancements)

## 🏥 Overview

This Patient Management System is specifically designed for surgical departments in medical centers. It provides a secure, user-friendly interface for managing patient records, surgical operations, medical staff assignments, and post-operative tracking.

**Key Highlights:**
- Multi-step patient registration form
- Department-based filtering and search
- Real-time session management
- Secure authentication with CSRF protection
- Responsive design with dark/light theme support
- Live reload during development

## ✨ Features

### Current Features

#### 🔐 Authentication & Security
- Secure login system with username/password authentication
- Session-based authentication with MongoDB store
- CSRF (Cross-Site Request Forgery) protection
- Rate limiting on login attempts (20 attempts per 15 minutes)
- Automatic session expiry after 15 minutes of inactivity
- XSS protection with Helmet.js
- Secure cookies (httpOnly, sameSite)

#### 👥 Patient Management
- **Add New Patients**: Multi-step form wizard for comprehensive patient data entry
- **View Patient Details**: Detailed view of patient information organized in cards
- **Edit Patient Records**: Update patient information with form validation
- **Delete Patient Records**: Remove patient records with confirmation
- **Search & Filter**: 
  - Real-time search by name, department, or other fields
  - Department-based filtering
  - Combined search and filter functionality

#### 📊 Data Organization
- Patient personal information (name, age, gender, blood type, address)
- Medical information (diagnosis, file number, admission date)
- Surgical information:
  - Department
  - Surgeon and assistant surgeons (up to 3)
  - Type of operation
  - Type of anesthesia
  - Anesthesiologist team
  - Scrub nurses
  - Operation notes
- Timestamps (creation and update dates)

#### 🎨 User Interface
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Theme Support**: Auto, light, and dark themes
- **Modern UI**: Bootstrap 5 with custom styling
- **Interactive Elements**:
  - Sidebar navigation
  - Tooltips on action buttons
  - Hover effects on table rows
  - Smooth transitions and animations

#### 🔧 Technical Features
- Server-side rendering with EJS templates
- MongoDB for data persistence
- RESTful API architecture
- Live reload for development
- Cache control to prevent stale data
- Method override for PUT/DELETE operations
- Moment.js for date formatting

## 🛠 Technology Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js (v4.21.1)
- **Database**: MongoDB with Mongoose ODM (v8.8.0)
- **Template Engine**: EJS (v3.1.10)
- **Authentication**: express-session with connect-mongodb-session

### Security
- **Helmet.js** (v8.1.0) - Security headers
- **CSURF** (v1.11.0) - CSRF protection
- **bcryptjs** (v2.4.3) - Password hashing (configured but not fully implemented)
- **express-rate-limit** (v8.1.0) - Rate limiting
- **validator** (v13.12.0) - Input validation

### Frontend
- **CSS Framework**: Bootstrap 5
- **Icons**: Bootstrap Icons (v1.10.5)
- **JavaScript**: Vanilla JS for interactivity
- **Theme**: Bootstrap theme switcher

### Development Tools
- **Live Reload**: livereload & connect-livereload
- **Environment Variables**: dotenv (v17.2.2)
- **Date Handling**: Moment.js (v2.30.1)

## 📁 Project Structure

```
newesam/
├── app.js                      # Main application entry point
├── package.json                # Project dependencies and scripts
├── .env                        # Environment variables (not in git)
├── .env.example                # Environment variables template
├── .gitignore                  # Git ignore rules
├── .hintrc                     # Code hints configuration
│
├── controllers/                # Business logic controllers
│   ├── auth.controller.js      # Authentication logic
│   └── patients.controller.js  # Patient management logic
│
├── middlewares/                # Custom middleware functions
│   └── isAuth.js               # Authentication middleware
│
├── models/                     # Database models
│   └── customerSchema.js       # Patient/Customer schema
│
├── routes/                     # Route definitions
│   ├── auth.routes.js          # Authentication routes
│   └── patients.routes.js      # Patient management routes
│
├── views/                      # EJS templates
│   ├── index.ejs               # Main dashboard/home page
│   ├── signup.ejs              # Signup page (unused)
│   └── user/                   # User-related views
│       ├── login.ejs           # Login page
│       ├── add.ejs             # Add patient form (multi-step)
│       ├── edit.ejs            # Edit patient form
│       ├── view.ejs            # Patient details view
│       └── search.ejs          # Search results page
│
└── public/                     # Static assets
    ├── css/                    # Stylesheets
    │   ├── bootstrap.min.css
    │   ├── login.css
    │   ├── myStyle.css
    │   └── sidebars.css
    │
    ├── js/                     # JavaScript files
    │   ├── bootstrap.bundle.min.js
    │   ├── color-modes.js
    │   ├── main.js
    │   └── sidebars.js
    │
    ├── img/                    # Images and logos
    │
    └── bootstrap-icons-1.10.5/ # Bootstrap icons font
```

## 🚀 Installation

### Prerequisites
- **Node.js** (v14 or higher)
- **MongoDB** (local installation or MongoDB Atlas account)
- **npm** or **yarn** package manager

### Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/esamali2200/newesam.git
   cd newesam
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   Then edit `.env` with your configuration (see Configuration section below)

4. **Start MongoDB**
   - **Local**: Ensure MongoDB service is running
   - **Atlas**: Use connection string from MongoDB Atlas

5. **Run the application**
   ```bash
   # Production mode
   npm start

   # Development mode (with nodemon)
   npm run watch
   ```

6. **Access the application**
   - Open browser and navigate to: `http://localhost:3000`
   - Default credentials are set in your `.env` file

## ⚙️ Configuration

Create a `.env` file in the root directory with the following variables:

```env
# Server Configuration
PORT=3000
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/newesam
# Or for MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/database?retryWrites=true&w=majority

# Session Secret (use a strong random string)
SESSION_SECRET=your_random_secret_key_here_change_this

# Admin Credentials
ADMIN_USERNAME=admin1234
ADMIN_PASSWORD=admin1234
```

### Important Configuration Notes:
- **SESSION_SECRET**: Generate a strong random string for production
- **MONGODB_URI**: Update with your MongoDB connection details
- **ADMIN_USERNAME/PASSWORD**: Change default credentials immediately
- **NODE_ENV**: Set to `production` when deploying

## 📖 Usage

### 1. Login
- Navigate to `http://localhost:3000`
- Enter admin credentials
- System will redirect to the dashboard upon successful login

### 2. Dashboard (Home Page)
- View all patient records in a sortable table
- Search patients by name, department, or other fields
- Filter by department using dropdown
- Quick actions: View, Edit patient details

### 3. Add New Patient
- Click "Add patients" in sidebar
- Fill multi-step form:
  - **Step 1**: Personal Information
  - **Step 2**: Medical Information
  - **Step 3**: Surgical Team Details
  - **Step 4**: Operation Details
- Submit to save

### 4. View Patient Details
- Click the eye icon in the patient table
- View comprehensive patient information organized by categories

### 5. Edit Patient
- Click the pencil icon in the patient table
- Update information in the form
- Save changes

### 6. Delete Patient
- Access through the patient details page
- Confirm deletion

### 7. Logout
- Click on "ZCM" in sidebar
- Select "Sign out" from dropdown

## 🔒 Security Features

### Implemented Security Measures

1. **Authentication & Session Management**
   - Session-based authentication with secure cookies
   - Automatic session expiry (15 minutes inactivity)
   - Session storage in MongoDB
   - Prevention of concurrent sessions

2. **CSRF Protection**
   - CSRF tokens on all forms
   - Token validation on POST requests

3. **Rate Limiting**
   - Login attempts limited to 20 per 15 minutes per IP
   - Prevents brute force attacks

4. **HTTP Security Headers (Helmet.js)**
   - X-Content-Type-Options: nosniff
   - X-Frame-Options: DENY
   - X-XSS-Protection: 1; mode=block
   - Content Security Policy (CSP)

5. **Cache Control**
   - Prevents browser caching of sensitive pages
   - Cache-Control headers on all routes

6. **Input Validation**
   - Validator.js library available for input sanitization
   - Trim and validate user inputs

### Security Best Practices to Implement
- Enable HTTPS in production
- Implement password hashing with bcrypt for user accounts
- Add input sanitization on all form fields
- Implement audit logging
- Add two-factor authentication (2FA)

## 🔗 API Routes

### Authentication Routes
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/` | Display login page | No |
| POST | `/` | Process login | No (Rate Limited) |
| POST | `/logout` | Logout user | Yes |

### Patient Management Routes
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/H` | Dashboard/Home with patient list | Yes |
| GET | `/user/add.html` | Add patient form | Yes |
| POST | `/user/add/html` | Create new patient | Yes |
| GET | `/user/:id` | View patient details | Yes |
| GET | `/edit/:id` | Edit patient form | Yes |
| PUT | `/edit/:id` | Update patient | Yes |
| DELETE | `/delete/:id` | Delete patient | Yes |
| POST | `/search` | Search patients | Yes |
| POST | `/fill` | Filter by department | Yes |

### Utility Routes
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/check-auth` | Check authentication status | No |

## 💾 Database Schema

### Customer/Patient Collection

```javascript
{
  _id: ObjectId,
  
  // Personal Information
  FirstName: String,
  lastName: String,
  age: Number (min: 0),
  gender: String,
  mobileNumber: String,
  address: String,
  country: String,
  bloodType: String,
  
  // Medical Information
  fileNU: String,              // File Number
  Department: String,
  diagnosis: String,
  AdmissionDate: Date,
  
  // Surgical Information
  surgeon: String,
  surgeonAssistent1: String,
  surgeonAssistent2: String,
  surgeonAssistent3: String,
  TypeofOperation: String,
  notes: String,
  
  // Anesthesia Team
  TypeOfAnasthesia: String,
  Anasthesiologist1: String,
  Anasthesiologist2: String,
  AnasthesiaTechnia: String,
  
  // Nursing Team
  Scrub1: String,
  Scrub2: String,
  
  // Timestamps (auto-generated)
  createdAt: Date,
  updatedAt: Date
}
```

### Sessions Collection
- Managed automatically by `connect-mongodb-session`
- Stores session data including user info and login status

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Coding Standards
- Use ES6+ syntax
- Follow existing code style
- Comment complex logic
- Test thoroughly before submitting

---

## 🚀 Future Enhancements & Recommendations

### 🔥 High Priority Improvements

#### 1. **Security Enhancements**
- [ ] **Implement proper password hashing with bcrypt** for admin users (currently configured but not used)
- [ ] **Add user role management** (Admin, Doctor, Nurse, Receptionist)
- [ ] **Enable HTTPS** in production environment
- [ ] **Implement Two-Factor Authentication (2FA)** for admin accounts
- [ ] **Add input sanitization** on all form fields to prevent XSS and injection attacks
- [ ] **Implement audit logging** to track all CRUD operations
- [ ] **Add SQL injection protection** for any raw queries
- [ ] **Update CSURF package** (currently deprecated - migrate to csrf-csrf or express-csrf)

#### 2. **User Management System**
- [ ] **Multi-user support** with different roles and permissions
- [ ] **User registration system** for medical staff
- [ ] **Password reset functionality** via email
- [ ] **User profile management** (update email, password, personal info)
- [ ] **Activity logs** per user for accountability
- [ ] **Permission-based access control** (e.g., nurses can only view, doctors can edit)

#### 3. **Patient Data Enhancements**
- [ ] **File upload system** for medical documents, X-rays, lab reports
- [ ] **Patient photo upload** for identification
- [ ] **Medical history timeline** showing all operations and visits
- [ ] **Prescription management** system
- [ ] **Lab results integration**
- [ ] **Vital signs tracking** (blood pressure, temperature, pulse)
- [ ] **Allergy information** prominent display
- [ ] **Emergency contact information**
- [ ] **Insurance information** and billing details

#### 4. **Search & Filtering Improvements**
- [ ] **Advanced search** with multiple criteria
- [ ] **Date range filtering** for operations
- [ ] **Export to Excel/PDF** for reports
- [ ] **Saved search filters** for quick access
- [ ] **Search by file number** with autocomplete
- [ ] **Recently viewed patients** quick access

#### 5. **Dashboard & Analytics**
- [ ] **Statistics dashboard** (total patients, operations by department, monthly trends)
- [ ] **Charts and graphs** (operations per surgeon, department workload)
- [ ] **Upcoming operations calendar** view
- [ ] **Bed availability tracker**
- [ ] **Staff availability schedule**
- [ ] **Real-time notifications** for critical updates

#### 6. **Operation Management**
- [ ] **Operation scheduling system** with calendar
- [ ] **Operating room booking** and availability
- [ ] **Pre-operation checklist** functionality
- [ ] **Post-operation notes** and follow-up tracking
- [ ] **Operation duration tracking**
- [ ] **Equipment and supplies** requirement list
- [ ] **Surgical team notifications**

#### 7. **Reporting System**
- [ ] **Custom report generator** (filter by date, department, surgeon)
- [ ] **Monthly/yearly statistics** exports
- [ ] **Surgical outcome reports**
- [ ] **Patient discharge summaries**
- [ ] **Automated report scheduling** (daily/weekly emails)

#### 8. **Mobile Responsiveness**
- [ ] **Progressive Web App (PWA)** support for offline access
- [ ] **Mobile app** (React Native or Flutter)
- [ ] **Barcode/QR code scanning** for patient identification
- [ ] **Touch-optimized interface** for tablets

#### 9. **Notifications & Alerts**
- [ ] **Email notifications** for important events
- [ ] **SMS alerts** for appointments and operations
- [ ] **In-app notifications** with bell icon
- [ ] **Reminder system** for follow-up appointments
- [ ] **Critical alerts** for emergency cases

#### 10. **API & Integration**
- [ ] **RESTful API documentation** (using Swagger/OpenAPI)
- [ ] **API authentication** with JWT tokens
- [ ] **Integration with hospital management systems** (HMS)
- [ ] **Integration with laboratory systems** (LIS)
- [ ] **Integration with pharmacy systems**
- [ ] **Telemedicine integration** for remote consultations

### 💡 Medium Priority Features

#### 11. **Backup & Recovery**
- [ ] **Automated database backups** (daily/weekly)
- [ ] **Backup restoration interface**
- [ ] **Data export/import** functionality
- [ ] **Version history** for patient records
- [ ] **Disaster recovery plan** implementation

#### 12. **Performance Optimization**
- [ ] **Implement pagination** on patient list (currently loads all)
- [ ] **Add database indexing** on frequently queried fields
- [ ] **Lazy loading** for images and large datasets
- [ ] **Caching strategy** with Redis for frequent queries
- [ ] **Database query optimization**
- [ ] **Compress static assets** (Gzip/Brotli)

#### 13. **UI/UX Improvements**
- [ ] **Keyboard shortcuts** for power users
- [ ] **Drag-and-drop file upload**
- [ ] **Inline editing** on tables
- [ ] **Breadcrumb navigation**
- [ ] **Print-friendly views** for patient records
- [ ] **Accessibility improvements** (ARIA labels, screen reader support)
- [ ] **Multi-language support** (i18n)

#### 14. **Form Enhancements**
- [ ] **Form validation** with clear error messages
- [ ] **Auto-save drafts** while filling forms
- [ ] **Conditional fields** based on department selection
- [ ] **Smart defaults** from previous entries
- [ ] **Duplicate patient detection** before saving

#### 15. **Appointment System**
- [ ] **Patient appointment booking**
- [ ] **Appointment reminders** (email/SMS)
- [ ] **Waiting list management**
- [ ] **Walk-in patient registration**
- [ ] **Appointment rescheduling**

### 🎯 Low Priority / Nice-to-Have

#### 16. **Communication Features**
- [ ] **Internal messaging system** between staff
- [ ] **Patient portal** for viewing their own records
- [ ] **Video consultation** integration
- [ ] **Chat support** for patient inquiries

#### 17. **Billing & Finance**
- [ ] **Invoice generation** for procedures
- [ ] **Payment tracking** and receipt generation
- [ ] **Insurance claim management**
- [ ] **Revenue reports** and analytics

#### 18. **Inventory Management**
- [ ] **Medical supplies tracking**
- [ ] **Equipment maintenance schedule**
- [ ] **Medication inventory**
- [ ] **Low stock alerts**

#### 19. **Quality Assurance**
- [ ] **Comprehensive unit tests** (Jest/Mocha)
- [ ] **Integration tests** for API endpoints
- [ ] **End-to-end testing** (Cypress/Playwright)
- [ ] **Code coverage** reporting
- [ ] **Continuous Integration/Deployment** (CI/CD) pipeline

#### 20. **Documentation**
- [ ] **API documentation** with Swagger
- [ ] **User manual** with screenshots
- [ ] **Video tutorials** for common tasks
- [ ] **Developer documentation** for contributors
- [ ] **Deployment guide** for production

---

## 🐛 Known Issues & Technical Debt

### Issues to Address
1. **Deprecated CSURF package** - Migrate to actively maintained alternative
2. **No password hashing** - bcrypt is installed but not implemented
3. **Hardcoded credentials** - Admin username/password in plain text (should be hashed)
4. **No pagination** - Home page loads all patients at once
5. **Limited error handling** - Some routes have minimal error handling
6. **No database indexes** - Queries may be slow with large datasets
7. **Session cleanup** - No automated cleanup of expired sessions
8. **Mixed concerns** - Some business logic in `app.js` should be in controllers
9. **Inconsistent naming** - "customer" schema but refers to "patients"
10. **No data validation** - No Mongoose validators or input sanitization

### Code Refactoring Recommendations
- Move inline routes from `app.js` to dedicated route files
- Implement service layer between controllers and models
- Add comprehensive error handling middleware
- Standardize response formats (success/error)
- Add JSDoc comments for better code documentation
- Separate configuration into dedicated config folder
- Implement environment-specific configs (dev/staging/prod)

---

## 📝 License

This project is licensed under the ISC License.

---

## 👨‍💻 Developer

**Esam Ali**
- GitHub: [@esamali2200](https://github.com/esamali2200)

---

## 🙏 Acknowledgments

- Bootstrap for the UI framework
- Express.js community for excellent middleware
- MongoDB for scalable database solution
- All contributors and medical staff who provided requirements

---

## 📞 Support

For support, please open an issue on GitHub or contact the development team.

---

**Note**: This is a medical application handling sensitive patient data. Ensure compliance with healthcare regulations (HIPAA, GDPR, etc.) and implement proper security measures before deploying to production.
