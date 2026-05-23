import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "./firebase";

export default function GuestOnlyRoute({ children }) {
  const [user, setUser] = useState(() => (auth ? undefined : null));

  useEffect(() => {
    if (!auth) return;
    const unsub = onAuthStateChanged(auth, setUser);
    return () => unsub();
  }, []);

  if (!auth) {
    return children;
  }

  if (user === undefined) {
    return (
      <div className="auth-loading" role="status">
        Loading…
      </div>
    );
  }

  if (user) {
    return <Navigate to="/main" replace />;
  }

  return children;
}
