import "./App.css";
import { useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithEmailAndPassword,
  signInWithPopup,
  updateProfile,
} from "firebase/auth";
import { auth } from "./firebase";

function normalizeEmail(email) {
  return String(email).trim().toLowerCase();
}

function authErrorMessage(error) {
  const code = error?.code;
  const map = {
    "auth/invalid-credential":
      "Wrong email or password, or this email was registered with Google — use “Sign in with Google”.",
    "auth/invalid-email": "Enter a valid email address.",
    "auth/user-disabled": "This account has been disabled.",
    "auth/too-many-requests": "Too many attempts. Wait a bit and try again.",
    "auth/email-already-in-use": "An account already exists with this email.",
    "auth/weak-password": "Use a password with at least 6 characters.",
    "auth/network-request-failed": "Network error. Check your connection.",
    "auth/account-exists-with-different-credential":
      "This email is already used with another sign-in method. Try the original provider.",
  };
  return map[code] ?? error?.message ?? "Something went wrong.";
}

function App() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSignupSubmit = async (event) => {
    event.preventDefault();

    if (!formData.name || !formData.email || !formData.password) {
      alert("Please fill in all fields.");
      return;
    }

    const email = normalizeEmail(formData.email);

    if (!auth) {
      alert("Add your Firebase keys to .env.local (see .env.example), then restart the dev server.");
      return;
    }

    try {
      const signupName = formData.name.trim();
      const { user } = await createUserWithEmailAndPassword(
        auth,
        email,
        formData.password
      );
      await updateProfile(user, { displayName: signupName });
      await user.reload();
      await user.getIdToken(true);
      try {
        sessionStorage.setItem(`signupDisplayName:${user.uid}`, signupName);
      } catch {
        /* ignore private mode / quota */
      }
      setFormData({
        name: "",
        email: "",
        password: "",
      });
      navigate("/main", {
        replace: true,
        state: { signupDisplayName: signupName },
      });
    } catch (error) {
      alert(authErrorMessage(error));
    }
  };

  const handleLoginSubmit = async (event) => {
    event.preventDefault();

    if (!formData.email || !formData.password) {
      alert("Please enter email and password.");
      return;
    }

    const email = normalizeEmail(formData.email);

    if (!auth) {
      alert("Add your Firebase keys to .env.local (see .env.example), then restart the dev server.");
      return;
    }

    try {
      await signInWithEmailAndPassword(auth, email, formData.password);
      navigate("/main", { replace: true });
    } catch (error) {
      alert(authErrorMessage(error));
    }
  };

  const handleGoogleSignIn = async () => {
    if (!auth) {
      alert("Add your Firebase keys to .env.local (see .env.example), then restart the dev server.");
      return;
    }

    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
      navigate("/main", { replace: true });
    } catch (error) {
      if (error.code === "auth/popup-closed-by-user") return;
      alert(authErrorMessage(error));
    }
  };

  return (
    <div>
      <Outlet
        context={{
          formData,
          handleChange,
          handleLoginSubmit,
          handleSignupSubmit,
          handleGoogleSignIn,
        }}
      />
    </div>
  );
}

export default App;
