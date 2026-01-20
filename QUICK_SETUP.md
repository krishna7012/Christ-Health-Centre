# Quick Manual Setup (2 minutes)

Your Firebase config is connected ✓

Now complete these quick steps in Firebase Console:

## Step 1: Deploy Security Rules

1. Go to Firebase Console → Christ Health Centre project
2. Click **Firestore Database** → **Rules** tab
3. Replace all rules with this:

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

4. Click **Publish**

## Step 2: Create 4 Health Centre Documents

Once rules are published, click "Start collection":

1. Collection: `health_centres`
2. First document ID: `A`
3. Add these fields:
   - name: "Block A Health Centre" (String)
   - isOpen: true (Boolean)
   - reason: "" (String)
   - timings: "9:00 AM - 5:00 PM" (String)
   - lastUpdated: (current timestamp)
   - Save

4. Repeat for B, C, D with same fields

## Step 3: Run the App

Done! Now in terminal:

```bash
npm run dev
```

App will open at http://localhost:3000

---

**Then you can test:**
- Student: Select centre → View status → Submit feedback
- Admin: Login with email/password → Manage centres
