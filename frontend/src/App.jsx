import { Routes, Route } from 'react-router-dom';
import { Suspense, lazy } from 'react';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import LoginPage from './pages/LoginPage';
import ClassesPage from './pages/ClassesPage';
import MyBookingsPage from './pages/MyBookingsPage';

// Lazy-load the Admin Panel (code-split via React.lazy + Suspense)
const AdminPanel = lazy(() => import('./pages/AdminPanel'));

export default function App() {
  return (
    <>
      <Navbar />
      <Suspense fallback={<p className="info">Loading admin panel...</p>}>
        <Routes>
          <Route path="/" element={<LoginPage />} />
          <Route
            path="/classes"
            element={<ProtectedRoute><ClassesPage /></ProtectedRoute>}
          />
          <Route
            path="/my-bookings"
            element={<ProtectedRoute><MyBookingsPage /></ProtectedRoute>}
          />
          <Route
            path="/admin"
            element={<ProtectedRoute><AdminPanel /></ProtectedRoute>}
          />
        </Routes>
      </Suspense>
    </>
  );
}
