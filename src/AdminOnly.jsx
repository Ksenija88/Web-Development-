import { Navigate } from "react-router-dom";
import { useAuth } from "./useAuth";

export default function AdminOnly({ children }) {
  const { loading, isAdmin } = useAuth();

  if (loading)
    return (
      <div className="p-6" role="status">
        Loading…
      </div>
    );

  return isAdmin ? children : <Navigate to="/" replace />;
}
