// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { 
    getAuth, 
    createUserWithEmailAndPassword, 
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged,
    updateProfile,
    sendPasswordResetEmail,
    GoogleAuthProvider,
    signInWithPopup  // Add this
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { 
    getFirestore, 
    doc, 
    setDoc, 
    getDoc,
    updateDoc
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-analytics.js";

const firebaseConfig = {
    apiKey: "AIzaSyBNTyp9ACkw4c3LWWyZHd2L0SWMvPPMGV8",
    authDomain: "healthquest-f2f79.firebaseapp.com",
    projectId: "healthquest-f2f79",
    storageBucket: "healthquest-f2f79.firebasestorage.app",
    messagingSenderId: "222986025811",
    appId: "1:222986025811:web:96b00dea1e53e630be3fa6",
    measurementId: "G-VCLQ9CEQRB"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const analytics = getAnalytics(app);

export { 
    auth, 
    db,
    analytics,
    createUserWithEmailAndPassword, 
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged,
    updateProfile,
    sendPasswordResetEmail,
    GoogleAuthProvider,    // Export Google Auth
    signInWithPopup,       // Export popup sign-in
    doc,
    setDoc,
    getDoc,
    updateDoc
};