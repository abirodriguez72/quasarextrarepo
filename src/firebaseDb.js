
import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBkdcGOaYEtn9VYoxsDJNjWqj07ZZw9Nto",
  authDomain: "quasartodolist-ef19b.firebaseapp.com",
  projectId: "quasartodolist-ef19b",
  storageBucket: "quasartodolist-ef19b.firebasestorage.app",
  messagingSenderId: "1061753039364",
  appId: "1:1061753039364:web:e9d30f2adafb312c20e351"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const db = getFirestore(app)

export default db;
