import { useEffect, useState } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "./firebase";
import { AuthContext } from "./useAuth";

// Keep this UID in sync with the read rule in firestore.rules.
const ADMIN_UID = "e2BUECsHodU0EfMk9XLoZK79lAr1";

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(undefined);

  useEffect(() => onAuthStateChanged(auth, setUser), []);

  const value = {
    user: user ?? null,
    loading: user === undefined,
    isAdmin: user?.uid === ADMIN_UID,
    logout: () => signOut(auth),
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
