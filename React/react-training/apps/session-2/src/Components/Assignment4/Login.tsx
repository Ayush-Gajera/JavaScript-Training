import { useAuth } from "../auth/AuthContext";
import { Navigate, useLocation } from "react-router-dom";

const Login = () => {
  const { login, isAuthenticated, isLoading } = useAuth();
  const location = useLocation();

  if (isAuthenticated) {
    const from = location.state?.from?.pathname || "/dashboard";
    return <Navigate to={from} replace />;
  }

  return (
    <div>
      <h2>Login</h2>
      <button onClick={() => login("user")}>Login as User</button>
      <button onClick={() => login("admin")}>Login as Admin</button>

      {isLoading && <p>Loading...</p>}
    </div>
  );
};

export default Login;
