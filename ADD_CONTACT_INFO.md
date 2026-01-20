# 📞 Adding Contact Information to Firebase

Your contact fields are now clickable with beautiful styling!

## To Add Phone & Email to Your Health Centres:

### Option 1: Manual Update in Firebase Console (3 minutes)

1. **Go to Firebase Console** → Christ Health Centre project
2. Click **Firestore Database** → **health_centres** collection
3. Click on document **"A"**
4. Click **"Add field"** button
5. Add these fields:
   
   **Field 1: phone**
   - Type: String
   - Value: `+91-9876543210` (or your actual number)
   
   **Field 2: email**
   - Type: String
   - Value: `health-a@college.edu` (or your actual email)

6. Click **Save**
7. **Repeat for documents B, C, D** with:
   - Block B: `+91-9876543211` and `health-b@college.edu`
   - Block C: `+91-9876543212` and `health-c@college.edu`
   - Block D: `+91-9876543213` and `health-d@college.edu`

### Option 2: Using Setup Script (1 minute)

If you want to automatically populate with sample data:

1. Go to Firebase Console → Firestore → Rules
2. Temporarily change to allow writes:
   ```firestore
   match /health_centres/{document=**} {
     allow write: if true;
   }
   ```
3. Click **Publish**
4. Run in terminal:
   ```bash
   node setupFirestore.js
   ```
5. Restore the secure rules

---

## Features Now Available:

✅ **Phone Number** - Click to call (tel: link)
✅ **Email Address** - Click to email (mailto: link)
✅ **Beautiful Buttons** - Gradient styling with hover effects
✅ **Responsive** - Works on mobile and desktop
✅ **Real-time** - Updates instantly from Firebase

---

## Preview:

When students visit the status page, they'll see:

```
📞 Contact Information
Phone: 📱 +91-9876543210    ← Click to call
Email: ✉️ health-a@college.edu  ← Click to email
```

Both links are styled as clickable buttons with purple gradient background.

---

**After adding phone/email fields, refresh your browser to see the changes!**
