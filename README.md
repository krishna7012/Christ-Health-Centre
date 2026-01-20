# College Health Centres Management System

A React web application for managing multiple health centres with real-time status updates and feedback collection.

## Project Structure

```
src/
├── components/
│   ├── CentreSelection.jsx       # Centre selection home page
│   ├── StatusPage.jsx             # Real-time health centre status
│   ├── FeedbackPage.jsx           # Student feedback form
│   ├── AdminLogin.jsx             # Admin authentication
│   └── AdminDashboard.jsx         # Admin management dashboard
├── firebase/
│   ├── config.js                  # Firebase initialization
│   └── firestoreService.js        # Firestore operations
├── styles/
│   ├── index.css
│   ├── App.css
│   ├── CentreSelection.css
│   ├── StatusPage.css
│   ├── FeedbackPage.css
│   ├── AdminLogin.css
│   └── AdminDashboard.css
└── App.jsx                         # Main app with routing
```

## Installation

1. **Install dependencies:**
   ```bash
   npm install react react-dom react-router-dom firebase
   ```

2. **Create `.env.local` file with Firebase credentials:**
   ```
   REACT_APP_FIREBASE_API_KEY=your_api_key
   REACT_APP_FIREBASE_AUTH_DOMAIN=your_auth_domain
   REACT_APP_FIREBASE_PROJECT_ID=your_project_id
   REACT_APP_FIREBASE_STORAGE_BUCKET=your_storage_bucket
   REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   REACT_APP_FIREBASE_APP_ID=your_app_id
   ```

3. **Start development server:**
   ```bash
   npm run dev
   ```

## Features

### Student Flow
- **Centre Selection** → Select from 4 health centres (Block A, B, C, D)
- **Status Page** → Real-time status updates using Firestore onSnapshot
- **Feedback Form** → Submit centre-specific feedback with student details

### Admin Flow
- **Admin Login** → Email/password authentication via Firebase
- **Dashboard** → Manage centre status, reasons, and timings
- **Feedback Viewer** → View all feedback for each centre
- **Real-time Updates** → Changes sync immediately to students

## Routes

| Route | Component | Type |
|-------|-----------|------|
| `/` | CentreSelection | Public |
| `/status/:centreId` | StatusPage | Public |
| `/feedback/:centreId` | FeedbackPage | Public |
| `/admin/login` | AdminLogin | Public |
| `/admin/dashboard` | AdminDashboard | Protected |

## Firestore Collections

### health_centres
```javascript
{
  id: "A",                           // Document ID: A, B, C, D
  name: "Block A Health Centre",
  isOpen: true,
  reason: "",
  timings: "9:00 AM - 5:00 PM",
  lastUpdated: Timestamp
}
```

### feedback
```javascript
{
  centreId: "A",
  centreName: "Block A Health Centre",
  studentName: "John Doe",
  studentId: "STU001",
  message: "Great service!",
  createdAt: Timestamp
}
```

## Security Rules

```firestore
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /health_centres/{document=**} {
      allow read: if true;
      allow write: if request.auth != null;
    }
    match /feedback/{document=**} {
      allow read: if request.auth != null;
      allow create: if true;
    }
  }
}
```

## Key Technologies

- **React 18** - UI Framework
- **React Router v6** - Client-side routing
- **Firebase v9+** - Backend services
  - Authentication - Admin login
  - Firestore - Real-time database
- **onSnapshot** - Real-time data synchronization
- **CSS** - Styling

## Development Notes

- All components use React Hooks (useState, useEffect, useParams, useNavigate)
- Real-time updates via Firestore `onSnapshot` on StatusPage
- Protected routes for admin dashboard
- Error handling and loading states implemented
- Responsive design for mobile compatibility
- Clean, modern UI with gradient backgrounds

## Firebase Setup

1. Create a Firebase project
2. Enable Authentication (Email/Password)
3. Create Firestore database
4. Create collections: `health_centres`, `feedback`
5. Add initial documents for centres A, B, C, D
6. Set Firestore security rules as shown above
7. Create admin user(s) via Firebase console

## Running Tests

Create initial test data in Firestore for development:
- Add 4 documents in `health_centres` with IDs: A, B, C, D
- Set `isOpen: true`, `timings: "9:00 AM - 5:00 PM"`
