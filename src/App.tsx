import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./Pages/Login";
import { useAuth } from "./context/AuthContext";

// const Dashboard = () => <div className="p-4">Welcome to Dashboard</div>;
import Dashboard from './Pages/Dashboard'; 
import SprintList from "./components/sprint/SprintList";
import ProjectDetail from "./Pages/ProjectDetail";

const ProtectedRoute = ({ children }: { children: JSX.Element }) => {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" />;
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        {/* ✅ Project detail page */}
        <Route
          path="/projects/:projectId"
          element={
            <ProtectedRoute>
              <ProjectDetail />
            </ProtectedRoute>
          }
        />
        {/* ✅ Sprint list route under a project */}
        <Route
          path="/projects/:projectId/sprints"
          element={
            <ProtectedRoute>
              <SprintList />
            </ProtectedRoute>
          }
        />

        {/* Redirect all unknown routes */}
        <Route path="*" element={<Navigate to="/dashboard" />} />
      </Routes>
    </Router>
  );
}

export default App;
