import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import { useAuth } from "./context/authStore";
import Home from "./pages/Home";
import Resources from "./pages/Resources";
import ResourceDetails from "./pages/ResourceDetails";
import About from "./pages/About";
import AdminLogin from "./pages/AdminLogin";
import Dashboard from "./pages/Dashboard";
import ResourceForm from "./pages/ResourceForm";
import UserDashboard from "./pages/UserDashboard";
import Feedback from "./pages/Feedback";
import AdminFeedback from "./pages/AdminFeedback";

function ProtectedRoute({ children }) {
  const { isAdmin } = useAuth();
  return isAdmin ? children : <Navigate to="/admin/login" replace />;
}

function UserRoute({ children }) {
  const { isUser } = useAuth();
  return isUser ? children : <Navigate to="/admin/login" replace />;
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="resources" element={<Resources />} />
        <Route path="resources/:id" element={<ResourceDetails />} />
        <Route path="about" element={<About />} />
        <Route path="admin/login" element={<AdminLogin />} />
        <Route path="admin" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="admin/feedback" element={<ProtectedRoute><AdminFeedback /></ProtectedRoute>} />
        <Route path="admin/resources/new" element={<ProtectedRoute><ResourceForm /></ProtectedRoute>} />
        <Route path="admin/resources/:id/edit" element={<ProtectedRoute><ResourceForm /></ProtectedRoute>} />
        <Route path="dashboard" element={<UserRoute><UserDashboard /></UserRoute>} />
        <Route path="feedback" element={<UserRoute><Feedback /></UserRoute>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
