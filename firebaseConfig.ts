// firebaseConfig.ts
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyCjZiFIYhrxck5v2Dl770D5Ugd4eoCJXuY",
  authDomain: "kasirapp-91856.firebaseapp.com",
  projectId: "kasirapp-91856",
  storageBucket: "kasirapp-91856.firebasestorage.app",
  messagingSenderId: "247844639902",
  appId: "1:247844639902:web:aabb38483d81d37e0b978f",
  measurementId: "G-5LGRW0S55E"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);


//const analytics = getAnalytics(app); ini dan measurementId: "G-5LGRW0S55E" sebenarnya tidak terpakai di ReactNative
//ini buat web tracking. boleh dihapus.
