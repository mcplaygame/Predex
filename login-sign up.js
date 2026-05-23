import { initializeApp } from "https://www.gstatic.com/firebasejs/12.13.0/firebase-app.js";
import { 
  getAuth, 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword 
} from "https://www.gstatic.com/firebasejs/12.13.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyB4r-AWa_xer561bY9s6Zb26Eoj_JrThUE",
  authDomain: "predex-yt.firebaseapp.com",
  projectId: "predex-yt",
  storageBucket: "predex-yt.firebasestorage.app",
  messagingSenderId: "930331959423",
  appId: "1:930331959423:web:d83ae70b23414687569f4a",
  measurementId: "G-Q93VNZ42LG"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);


// 🔥 SIGNUP
window.signup = function () {

  let email = document.getElementById("signupEmail").value;
  let password = document.getElementById("signupPassword").value;
  let confirm = document.getElementById("signupConfirm").value;

  if(password !== confirm){
    alert("Passwords do not match!");
    return;
    
  }

  createUserWithEmailAndPassword(auth, email, password)
    .then(() => {
      alert("Signup Successful");
      window.location.href = "index.html";
    })
    .catch(err => alert(err.message));
}


// 🔑 LOGIN
window.login = function () {

  let email = document.getElementById("loginEmail").value;
  let password = document.getElementById("loginPassword").value;

  signInWithEmailAndPassword(auth, email, password)
    .then(() => {
      window.location.href = "main.html";
    })
    .catch(err => alert("Email or Password Wrong!"));
}