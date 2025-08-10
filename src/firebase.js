import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';


const firebaseConfig = {
  apiKey: "AIzaSyDSsuYoDZxdgTGhEoeIxIMznSM2IZMul6E",
  authDomain: "internhub-188fb.firebaseapp.com",
  projectId: "internhub-188fb",
  storageBucket: "internhub-188fb.firebasestorage.app",
  messagingSenderId: "96285016856",
  appId: "1:96285016856:web:b088c548831a7b2174946d",
  measurementId: "G-2Z5GESPQS8"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };
