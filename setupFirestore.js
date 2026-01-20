import { initializeApp } from 'firebase/app';
import { getFirestore, collection, doc, setDoc, serverTimestamp } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyAyfe4WTvLWRM2p_j4WTfwG6yiMg9E9iPk",
  authDomain: "christ-health-centre.firebaseapp.com",
  projectId: "christ-health-centre",
  storageBucket: "christ-health-centre.firebasestorage.app",
  messagingSenderId: "845774742325",
  appId: "1:845774742325:web:007ce84e5161e1ba2f627c",
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

async function setupFirestore() {
  try {
    const centres = [
      { id: 'A', name: 'Block A Health Centre', phone: '+91-9876543210', email: 'health-a@college.edu' },
      { id: 'B', name: 'Block B Health Centre', phone: '+91-9876543211', email: 'health-b@college.edu' },
      { id: 'C', name: 'Block C Health Centre', phone: '+91-9876543212', email: 'health-c@college.edu' },
      { id: 'D', name: 'Block D Health Centre', phone: '+91-9876543213', email: 'health-d@college.edu' },
    ];

    console.log('\n📚 Creating health_centres collection...\n');

    for (const centre of centres) {
      const docRef = doc(db, 'health_centres', centre.id);
      await setDoc(docRef, {
        name: centre.name,
        isOpen: true,
        reason: '',
        timings: '9:00 AM - 5:00 PM',
        phone: centre.phone,
        email: centre.email,
        lastUpdated: serverTimestamp(),
      });
      console.log(`  ✓ Document ${centre.id}: ${centre.name}`);
    }

    console.log('\n✓ Firestore initialization complete!');
    console.log('✓ All 4 health centres created (A, B, C, D)\n');
    
    console.log('📋 NEXT STEPS:');
    console.log('1. Go to Firebase Console');
    console.log('2. Firestore Database → Rules tab');
    console.log('3. Deploy the security rules from FIRESTORE_RULES.txt');
    console.log('4. Create admin user: admin@college.edu / Admin123!');
    console.log('5. Run: npm run dev\n');
    
    process.exit(0);
  } catch (error) {
    console.error('\n✗ Error:', error.message);
    console.log('\nTo fix this:');
    console.log('1. Go to Firebase Console');
    console.log('2. Firestore Database → Rules tab');
    console.log('3. Temporarily change this rule:');
    console.log('   match /health_centres/{document=**} {');
    console.log('     allow write: if true;');
    console.log('   }');
    console.log('4. Click Publish');
    console.log('5. Run this script again');
    console.log('6. Then restore the proper security rules\n');
    process.exit(1);
  }
}

setupFirestore();
