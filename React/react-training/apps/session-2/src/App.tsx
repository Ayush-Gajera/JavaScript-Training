import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import Home from "./Components/Assignment4/Homepage";
import About from "./Components/Pages/About";
import Dashboard from "./Components/Assignment4/Dashboard";
import Profile from "./Components/Pages/Profile";
import Admin from "./Components/Pages/Admin";
import { AuthProvider } from "./Components/auth/AuthContext";
import Login from "./Components/Assignment4/Login";
import ProtectedRoute from "./Components/ProtectedRoute";
import HooksDemo from "./Components/hook/Hook";
import Layout from "./Components/Layout";
import RoleRoute from "./Components/RoleRoute";
import NotFoundPage from "./Components/NotFound";
import UnauthorizedPage from "./Components/Unauthorized";

function App() {
  return (
    <>
      <HooksDemo />
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<Home />}></Route>
              <Route path="/about" element={<About />}></Route>
              <Route path="/login" element={<Login />}></Route>
              <Route path="/unauthorized" element={<UnauthorizedPage />}></Route>

              <Route element={<ProtectedRoute />}>
                <Route path="/dashboard" element={<Dashboard />}></Route>
                <Route path="/profile" element={<Profile />}></Route>
              </Route>

              <Route element={<RoleRoute allowedRoles={['admin']} />}>
                <Route path="/admin" element={<Admin />}></Route>
              </Route>

              <Route path="*" element={<NotFoundPage />}></Route>
            </Route>
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </>
  );
}

export default App;
