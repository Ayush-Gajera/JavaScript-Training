import { Link } from "react-router-dom";
import { useAuth } from "../Components/auth/AuthContext";

export default function Unauthorized() {
  const { logout } = useAuth();

  return (
    <div>
      <h1>Unauthorized Access</h1>
      <p>You do not have permission to view this page.</p>
      <div >
        <Link to="/">
          Go Home
        </Link>
        <Link 
          to="/login" 
          onClick={logout}
        
        >
          Log in with a different account
        </Link>
      </div>
    </div>
  );
}
