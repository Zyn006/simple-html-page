alert("hello")
// Import Firebase modules
import { initializeApp} from "https://www.gstatic.com/firebasejs/12.4.0/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword} from "https://www.gstatic.com/firebasejs/12.4.0/firebase-auth.js";

// Your Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyBY4tmRrX8jRfBFSbjM6Q8IH7xdm2zrQZw",
  authDomain: "login-bdbef.firebaseapp.com",
  projectId: "login-bdbef",
  storageBucket: "login-bdbef.firebasestorage.app",
  messagingSenderId: "480326356189",
  appId: "1:480326356189:web:3709680911e83bc0dc5f34"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// Handle signup
document.getElementById("signupForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  createUserWithEmailAndPassword(auth, email, password)
.then((userCredential) => {
      alert("Signup successful!");
      console.log("User:", userCredential.user);
})
.catch((error) => {
      alert("Error: " + error.message);
});
});



import { signInWithEmailAndPassword} from "https://www.gstatic.com/firebasejs/12.4.0/firebase-auth.js";

document.getElementById("loginForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  signInWithEmailAndPassword(auth, email, password)
.then((userCredential) => {
      alert("Login successful!");
      console.log("Logged in as:", userCredential.user.email);
})
.catch((error) => {
      alert("Login error: " + error.message);
});
});

import { getFirestore, doc, setDoc} from "https://www.gstatic.com/firebasejs/12.4.0/firebase-firestore.js";

const db = getFirestore(app);

document.getElementById("dataForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const data = document.getElementById("userData").value;
  const user = auth.currentUser;

  if (user) {
    const userDoc = doc(db, "users", user.uid);
    await setDoc(userDoc, { info: data});
    alert("Data saved!");
} else {
    alert("Please log in first.");
}
});