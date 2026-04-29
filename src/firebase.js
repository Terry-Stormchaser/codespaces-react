// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyB_4pIkcSafwN40pHQhqTUQzZD_kGkvjG0",
    authDomain: "talksy-pro.firebaseapp.com",
    projectId: "talksy-pro",
    storageBucket: "talksy-pro.firebasestorage.app",
    messagingSenderId: "375186474902",
    appId: "1:375186474902:web:fa424ad9ee312990debfb7",
    measurementId: "G-FEWD8NWQ4Q"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);