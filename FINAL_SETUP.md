# ⚡ Firebase Setup - Final Steps (5 minutes)

✅ **Done:**
- Firebase config added to `.env.local`
- All dependencies installed
- React app ready

❌ **Blocked by:** Firestore security rules preventing document creation

## Complete These Steps:

### Step 1: Temporarily Allow Writes (2 minutes)

1. **Go to Firebase Console** → Christ Health Centre project
2. Click **Firestore Database** → **Rules** tab
3. Replace current rules with this **TEMPORARY** rule:

```firestore
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /health_centres/{document=**} {
      allow read, write: if true;
    }
    match /feedback/{document=**} {
      allow read, write: if true;
    }
  }
}
```

4. Click **Publish** (blue button)
5. Wait for "Rules updated" message

### Step 2: Run Setup Script (1 minute)

In terminal, run:
```bash
node setupFirestore.js
```

You should see:
```
✓ Document A: Block A Health Centre
✓ Document B: Block B Health Centre
✓ Document C: Block C Health Centre
✓ Document D: Block D Health Centre
✓ Firestore initialization complete!
```

### Step 3: Restore Proper Security Rules (1 minute)

1. Go back to Firebase Console → Firestore → Rules tab
2. Replace with **FINAL SECURE** rules:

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

3. Click **Publish**

### Step 4: Create Admin User (1 minute)

1. Go to Firebase Console → **Authentication** → **Users** tab
2. Click **Add user** button
3. Email: `admin@college.edu`
4. Password: `Admin123!`
5. Click **Add user**

### Step 5: Start the App (1 minute)

In terminal:
```bash
npm run dev
```

App opens at `http://localhost:3000` ✓

---

## Test It

**Student Flow:**
1. Home page → Select Block A → Status page shows OPEN
2. Submit feedback with name & ID

**Admin Flow:**
1. Admin Login → admin@college.edu / Admin123!
2. Select centre → Update status to CLOSED → Save
3. Refresh student page → Shows CLOSED in real-time!

---

**Ready? Follow the 5 steps above!**
