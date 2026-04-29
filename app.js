import {initializeApp} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import {
    getAuth,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    sendEmailVerification,
    sendPasswordResetEmail,
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

const firebaseConfig= { 
    apiKey: "AIzaSyCNa8tXICqcUUJQiUv9MS1vtbkVdYjV0lI",
    authDomain: "auth-system-f2e62.firebaseapp.com",
    projectId: "auth-system-f2e62",
    storageBucket: "auth-system-f2e62.appspot.com",
    messagingSenderId: "413354587550",
    appId: "1:413354587550:web:8e42c7a923e58f6fafd28f"
  };    

//init
const app= initializeApp(firebaseConfig);
const auth= getAuth(app);
//signup
window.Signup= async function() {
    const email= document.getElementById("email").value;
    const password= document.getElementById("password").value;
    try{
        const userCred= await createUserWithEmailAndPassword(auth, email, password);
        await sendEmailVerification(userCred.user);
        alert("Signup successful! Verify email.");
    }
    catch(error) {
        alert(error.message);
    }
};
//Login
window.Login= async function() {
    const email= document.getElementById("email").value;
    const password= document.getElementById("password").value;
    try{
        const userCred= await signInWithEmailAndPassword(auth, email, password);
        if(!userCred.user.emailVerified)
            {
                alert("Verify email first!");
                return;
            }
        window.location.href= "dashboard.html";
    }
    catch(error) {
        alert(error.message);
    }
    };
//Reset password
window.resetPassword= async function() {
    const email= document.getElementById("email").value;
    try{
        await sendPasswordResetEmail(auth,email);
        alert("Reset link sent!");
    }
    catch(error) {
        alert(error.message);
    }
};