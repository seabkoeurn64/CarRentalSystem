import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import DashboardLayout from './layouts/DashboardLayout';
import MainLayout from './layouts/MainLayout';
import Dashboard from './pages/Dashboard';
import Bookings from './pages/Bookings';
import StaffManagement from './pages/StaffManagement';
import Vehicles from './pages/Vehicles';
import Payments from './pages/Payments';
import UXUIManagement from './pages/UXUIManagement';
import Security from './pages/Security';
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import CarDetails from './pages/CarDetails';
import Profile from './pages/Profile';
import Login from './pages/Login';
import Register from './pages/Register';

function App() {
    return (
        <Router>
            <Routes>
                {/* Auth Routes */}
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                {/* Public Routes */}
                <Route path="/" element={<MainLayout />}>
                    <Route index element={<Home />} />
                    <Route path="catalog" element={<Catalog />} />
                    <Route path="car/:id" element={<CarDetails />} />
                    <Route path="profile" element={<Profile />} />
                </Route>

                {/* Admin Routes */}
                <Route path="/admin" element={<DashboardLayout />}>
                    <Route index element={<Dashboard />} />
                    <Route path="bookings" element={<Bookings />} />
                    <Route path="vehicles" element={<Vehicles />} />
                    <Route path="staff" element={<StaffManagement />} />
                    <Route path="payments" element={<Payments />} />
                    <Route path="ux-ui" element={<UXUIManagement />} />
                    <Route path="security" element={<Security />} />
                </Route>

                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </Router>
    );
}

export default App;
