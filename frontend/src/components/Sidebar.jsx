import { NavLink } from 'react-router-dom';
import {
    LayoutDashboard,
    Settings,
    Users,
    Calendar,
    Car,
    LogOut,
    ChevronRight,
    ShieldCheck,
    CreditCard
} from 'lucide-react';
import { motion } from 'framer-motion';

const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/admin' },
    { icon: Calendar, label: 'Bookings', path: '/admin/bookings' },
    { icon: Car, label: 'Vehicles', path: '/admin/vehicles' },
    { icon: Users, label: 'Staff Management', path: '/admin/staff' },
    { icon: CreditCard, label: 'Payments', path: '/admin/payments' },
    { icon: Settings, label: 'UX/UI Management', path: '/admin/ux-ui' },
    { icon: ShieldCheck, label: 'Security', path: '/admin/security' },
];

const Sidebar = () => {
    return (
        <aside className="w-72 h-screen glass-sidebar fixed left-0 top-0 flex flex-col p-6 z-50">
            <div className="flex items-center gap-3 mb-10 px-2">
                <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-cyan-500/20">
                    <Car className="text-white w-6 h-6" />
                </div>
                <div>
                    <h1 className="text-xl font-bold premium-gradient-text tracking-tight">POWER ADMIN</h1>
                    <p className="text-[10px] text-muted-foreground uppercase tracking-[0.2em] font-medium">Car Rental System</p>
                </div>
            </div>

            <nav className="flex-1 space-y-2">
                {menuItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) => `
              flex items-center justify-between group px-4 py-3 rounded-xl transition-all duration-300
              ${isActive
                                ? 'bg-gradient-to-r from-cyan-500/10 to-indigo-500/10 text-white border border-white/10 shadow-lg'
                                : 'text-muted-foreground hover:bg-white/5 hover:text-white border border-transparent'}
            `}
                    >
                        <div className="flex items-center gap-3">
                            <item.icon className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" />
                            <span className="font-medium">{item.label}</span>
                        </div>
                        <ChevronRight className="w-4 h-4 opacity-0 -translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0" />
                    </NavLink>
                ))}
            </nav>

            <div className="mt-auto pt-6 border-t border-white/5">
                <button className="flex items-center gap-3 px-4 py-3 w-full text-muted-foreground hover:text-red-400 hover:bg-red-400/5 rounded-xl transition-all duration-300 group">
                    <LogOut className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                    <span className="font-medium">Logout</span>
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
