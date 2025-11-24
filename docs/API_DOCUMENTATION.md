# Hospital Management System API Documentation

## Table of Contents
1. [Overview](#overview)
2. [Authentication](#authentication)
3. [API Endpoints](#api-endpoints)
4. [Error Handling](#error-handling)
5. [Data Models](#data-models)

## Overview

### Base URL
```
http://localhost:3000
```

### Technologies
- **Backend Framework**: Express.js v4.21.1
- **Database**: MongoDB (Mongoose ODM)
- **Authentication**: Session-based with CSRF protection
- **Security**: Helmet.js, Rate Limiting, bcrypt

### Response Format
All API responses follow this structure:

**Success Response:**
```json
{
  "status": "success",
  "data": { ... }
}
```

**Error Response:**
```json
{
  "status": "fail",
  "message": "Error message here"
}
```

---

## Authentication

### Login
**POST** `/login`

Authenticates a user and creates a session.

**Request Body:**
```json
{
  "username": "admin1234",
  "password": "admin1234",
  "_csrf": "csrf-token-here"
}
```

**Response:**
- **200 OK**: Redirects to `/H` (Home Dashboard)
- **401 Unauthorized**: Invalid credentials

**Rate Limit:** 5 requests per 15 minutes

---

### Logout
**POST** `/logout`

Destroys the user session.

**Request Body:**
```json
{
  "_csrf": "csrf-token-here"
}
```

**Response:**
- **302 Redirect**: To `/` (Login page)

---

### Check Authentication Status
**GET** `/check-auth`

Checks if the user is authenticated.

**Response:**
- **200 OK**: "Authenticated"
- **401 Unauthorized**: "Not authenticated"

---

## API Endpoints

### Patients

#### Get All Patients (Dashboard)
**GET** `/H`

Returns the dashboard with patient statistics and data.

**Authentication:** Required

**Response Data:**
- `arr`: Array of all patients
- `stats`: Object containing:
  - `totalPatients`: Total number of patients
  - `todayPatients`: Patients added today
  - `thisWeekPatients`: Patients added this week
  - `thisMonthPatients`: Patients added this month
- `departmentStats`: Patient count by department
- `surgeonStats`: Patient count by surgeon
- `assistants`: Array of unique assistant surgeons
- `anesthesiologists`: Array of unique anesthesiologists
- `recentPatients`: Last 5 patients added
- `genderStats`: Patient count by gender

---

#### Get Patient by ID
**GET** `/user/:id`

Retrieves a single patient's detailed information.

**Authentication:** Required

**URL Parameters:**
- `id` (string): MongoDB ObjectId of the patient

**Response:**
- **200 OK**: Renders patient view with patient data
- **404 Not Found**: Patient not found

---

#### Create New Patient
**POST** `/user/add/html`

Creates a new patient record.

**Authentication:** Required

**Request Body:**
```json
{
  "FirstName": "Ahmed",
  "lastName": "Hassan",
  "age": 45,
  "gender": "Male",
  "bloodType": "A+",
  "mobileNumber": "+218 91 234 5678",
  "address": "Zliten, Libya",
  "country": "Libya",
  "Department": "Cardiology",
  "surgeon": "Dr. Omar Khalil",
  "surgeonAssistent1": "Dr. Sara Ahmed",
  "surgeonAssistent2": "Dr. Fatima Ali",
  "surgeonAssistent3": "",
  "Anasthesiologist1": "Dr. Youssef Mansour",
  "Anasthesiologist2": "",
  "TypeOfAnasthesia": "General",
  "AnasthesiaTechnia": "Dr. Ali Karim",
  "Scrub1": "Nurse Sara",
  "Scrub2": "Nurse Layla",
  "TypeofOperation": "Angioplasty",
  "diagnosis": "Coronary Artery Disease",
  "fileNU": "C001",
  "AdmissionDate": "2024-11-21",
  "notes": "Patient has history of hypertension",
  "_csrf": "csrf-token-here"
}
```

**Response:**
- **302 Redirect**: To `/H` (Dashboard)

---

#### Update Patient
**PUT** `/edit/:id`

Updates an existing patient record.

**Authentication:** Required

**URL Parameters:**
- `id` (string): MongoDB ObjectId of the patient

**Request Body:** Same as Create Patient

**Response:**
- **302 Redirect**: To `/user/:id` (Patient detail page)

---

#### Delete Patient
**DELETE** `/delete/:id`

Deletes a patient record.

**Authentication:** Required

**URL Parameters:**
- `id` (string): MongoDB ObjectId of the patient

**Response:**
- **302 Redirect**: To `/H` (Dashboard)

---

#### Search Patients
**POST** `/search`

Searches for patients by first name or last name.

**Authentication:** Required

**Request Body:**
```json
{
  "searchText": "Ahmed",
  "_csrf": "csrf-token-here"
}
```

**Response:**
- **200 OK**: Renders search results with matching patients

---

#### Filter Patients by Department
**POST** `/fill`

Filters patients by department.

**Authentication:** Required

**Request Body:**
```json
{
  "Department": "Cardiology",
  "_csrf": "csrf-token-here"
}
```

**Response:**
- **200 OK**: Renders filtered patients

---

### Staff Management

#### Get Add Staff Form
**GET** `/staff/add`

Displays the form to add new staff members.

**Authentication:** Required

**Response:**
- **200 OK**: Renders addStaff.ejs with CSRF token

---

#### Create New Staff Member
**POST** `/staff/add`

Creates a new medical staff member.

**Authentication:** Required

**Request Body:**
```json
{
  "firstName": "Omar",
  "lastName": "Khalil",
  "gender": "Male",
  "age": 45,
  "mobileNumber": "+218 91 234 5678",
  "bloodType": "A+",
  "address": "Zliten, Libya",
  "country": "Libya",
  "staffType": "Surgeon",
  "department": "Cardiology",
  "employeeId": "EMP-001",
  "specialization": "Interventional Cardiology",
  "licenseNumber": "LIC-12345",
  "experience": 15,
  "joiningDate": "2024-01-15",
  "email": "omar.khalil@hospital.ly",
  "emergencyContactName": "Fatima Khalil",
  "emergencyContactNumber": "+218 92 345 6789",
  "emergencyRelationship": "Spouse",
  "qualifications": "MD, FRCS",
  "notes": "Expert in coronary interventions",
  "_csrf": "csrf-token-here"
}
```

**Response:**
- **302 Redirect**: To `/H?success=Staff member added successfully`
- **400 Bad Request**: Employee ID already exists

---

#### Get All Staff
**GET** `/staff/all`

Retrieves all staff members.

**Authentication:** Required

**Response:**
```json
{
  "success": true,
  "staff": [...]
}
```

---

#### Get Staff by ID
**GET** `/staff/:id`

Retrieves a single staff member's information.

**Authentication:** Required

**URL Parameters:**
- `id` (string): MongoDB ObjectId of the staff member

**Response:**
```json
{
  "success": true,
  "staff": {...}
}
```

---

#### Update Staff
**PUT** `/staff/:id`

Updates a staff member's information.

**Authentication:** Required

**URL Parameters:**
- `id` (string): MongoDB ObjectId of the staff member

**Request Body:** Same as Create Staff Member

**Response:**
```json
{
  "success": true,
  "staff": {...}
}
```

---

#### Delete Staff
**DELETE** `/staff/:id`

Deletes a staff member.

**Authentication:** Required

**URL Parameters:**
- `id` (string): MongoDB ObjectId of the staff member

**Response:**
```json
{
  "success": true,
  "message": "Staff member deleted successfully"
}
```

---

## Error Handling

### Error Codes

| Status Code | Meaning |
|-------------|---------|
| 200 | Success |
| 400 | Bad Request - Invalid input |
| 401 | Unauthorized - Authentication required |
| 403 | Forbidden - Insufficient permissions |
| 404 | Not Found - Resource doesn't exist |
| 409 | Conflict - Resource already exists |
| 429 | Too Many Requests - Rate limit exceeded |
| 500 | Internal Server Error |

### Error Response Example
```json
{
  "status": "fail",
  "message": "Employee ID already exists. Please use a different ID."
}
```

---

## Data Models

### Patient Model
```javascript
{
  FirstName: String,
  lastName: String,
  mobileNumber: String,
  address: String,
  age: Number (min: 0),
  gender: String,
  country: String,
  surgeon: String,
  bloodType: String,
  Department: String,
  surgeonAssistent1: String,
  surgeonAssistent2: String,
  surgeonAssistent3: String,
  AnasthesiaTechnia: String,
  Scrub2: String,
  Scrub1: String,
  TypeOfAnasthesia: String,
  Anasthesiologist1: String,
  Anasthesiologist2: String,
  TypeofOperation: String,
  notes: String,
  diagnosis: String,
  fileNU: String,
  AdmissionDate: Date,
  createdAt: Date (auto),
  updatedAt: Date (auto)
}
```

### Staff Model
```javascript
{
  firstName: String (required),
  lastName: String (required),
  gender: String (required),
  age: Number (min: 18),
  mobileNumber: String (required),
  bloodType: String,
  address: String,
  country: String,
  staffType: String (required),
  department: String (required),
  employeeId: String (required, unique),
  specialization: String,
  licenseNumber: String,
  experience: Number,
  joiningDate: Date,
  email: String,
  emergencyContactName: String,
  emergencyContactNumber: String,
  emergencyRelationship: String,
  qualifications: String,
  notes: String,
  status: String (default: 'Active', enum: ['Active', 'On Leave', 'Inactive']),
  createdAt: Date (auto),
  updatedAt: Date (auto)
}
```

---

## Security

### CSRF Protection
All POST, PUT, and DELETE requests require a valid CSRF token in the request body as `_csrf`.

### Rate Limiting
- **Login endpoint**: 5 requests per 15 minutes
- **Other endpoints**: 100 requests per 15 minutes

### Session Management
- **Session Timeout**: 15 minutes of inactivity
- **Session Cookie**: HttpOnly, SameSite=strict
- **Secure Cookie**: Enabled in production

### Password Security
- Admin passwords are hashed using bcrypt with 10 salt rounds
- Passwords are never stored or transmitted in plain text

---

## Best Practices

1. **Always include CSRF token** in form submissions
2. **Check authentication** before accessing protected routes
3. **Validate input data** on both client and server side
4. **Handle errors gracefully** with appropriate error messages
5. **Use HTTPS** in production environments
6. **Keep sessions secure** and implement proper logout
7. **Monitor rate limits** to avoid blocking legitimate users

---

## Support

For issues or questions, please contact the development team or refer to the main README.md file.
