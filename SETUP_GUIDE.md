# Firebase & Firestore Setup Guide

## 1. Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project"
3. Enter project name: "Health Centres"
4. Click "Create project"

## 2. Enable Authentication

1. Go to **Authentication** → **Sign-in method**
2. Enable **Email/Password** provider
3. Go to **Users** tab
4. Click "Add user" and create admin accounts (e.g., admin@college.edu)

## 3. Create Firestore Database

1. Go to **Firestore Database**
2. Click "Create database"
3. Start in **production mode**
4. Select a region close to your location
5. Click "Enable"

## 4. Create Collections and Documents

### Collection: health_centres

Create 4 documents with IDs: **A**, **B**, **C**, **D**

**Document A:**
```json
{
  "name": "Block A Health Centre",
  "isOpen": true,
  "reason": "",
  "timings": "9:00 AM - 5:00 PM",
  "lastUpdated": (current timestamp)
}
```

**Document B:**
```json
{
  "name": "Block B Health Centre",
  "isOpen": true,
  "reason": "",
  "timings": "9:00 AM - 5:00 PM",
  "lastUpdated": (current timestamp)
}
```

**Document C:**
```json
{
  "name": "Block C Health Centre",
  "isOpen": true,
  "reason": "",
  "timings": "9:00 AM - 5:00 PM",
  "lastUpdated": (current timestamp)
}
```

**Document D:**
```json
{
  "name": "Block D Health Centre",
  "isOpen": true,
  "reason": "",
  "timings": "9:00 AM - 5:00 PM",
  "lastUpdated": (current timestamp)
}
```

### Collection: feedback

No need to create documents initially. They will be created when students submit feedback.

## 5. Set Firestore Security Rules

1. Go to **Firestore Database** → **Rules** tab
2. Replace the default rules with the contents of `FIRESTORE_RULES.txt`
3. Click "Publish"

## 6. Get Firebase Config

1. Go to **Project Settings** (gear icon)
2. Go to **General** tab
3. Scroll down to "Your apps"
4. Click on the web app (or create one with icon `</>`
5. Copy the Firebase config object

## 7. Configure Environment Variables

1. Create `.env.local` file in project root
2. Add Firebase config values:

```
REACT_APP_FIREBASE_API_KEY=your_api_key
REACT_APP_FIREBASE_AUTH_DOMAIN=your_auth_domain
REACT_APP_FIREBASE_PROJECT_ID=your_project_id
REACT_APP_FIREBASE_STORAGE_BUCKET=your_storage_bucket
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
REACT_APP_FIREBASE_APP_ID=your_app_id
```

## 8. Install Dependencies

```bash
npm install
```

## 9. Start Development Server

```bash
npm run dev
```

The app will open at `http://localhost:3000`

## Testing the App

### Student Flow:
1. Go to home page (`/`)
2. Select a health centre (e.g., Block A)
3. View real-time status on `/status/A`
4. Submit feedback on `/feedback/A`

### Admin Flow:
1. Click "Admin Login" on home page
2. Login with email: `admin@college.edu` and password you created
3. Update centre status, reason, timings
4. View student feedback in dashboard

## Common Issues

### Issue: "Firebase config is not provided"
**Solution:** Make sure `.env.local` file exists with all Firebase credentials

### Issue: "Permission denied" when updating centre
**Solution:** Make sure you're logged in as admin and Firestore rules are deployed correctly

### Issue: Real-time updates not working
**Solution:** Check Firestore rules allow read access to health_centres collection

### Issue: Feedback not saving
**Solution:** Check Firestore rules allow create access to feedback collection for unauthenticated users

## Deploy to Production

### Build the app:
```bash
npm run build
```

### Deploy to Firebase Hosting:
```bash
npm install -g firebase-tools
firebase login
firebase init hosting
firebase deploy
```

### Or deploy to Vercel/Netlify:
1. Push code to GitHub
2. Connect repository to Vercel/Netlify
3. Set environment variables in deployment settings
4. Deploy automatically on push
