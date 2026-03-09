import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { Bell, Search, User } from 'lucide-react';

const DashboardLayout = () => {
    return (
        <div className="flex bg-[hsl(var(--background))] min-h-screen">
            <Sidebar />

            <main className="flex-1 ml-72 p-8 pt-4 relative">
                {/* Top Navbar */}
                <header className="flex items-center justify-between mb-4">
                    <div>{/* Spacer or Title can go here */}</div>

                    <div className="flex items-center gap-4">
                        <button className="p-2.5 bg-white/5 border border-white/10 rounded-xl text-muted-foreground hover:text-white hover:bg-white/10 transition-all relative">
                            <Bell className="w-5 h-5" />
                            <span className="absolute top-2 right-2 w-2 h-2 bg-cyan-500 rounded-full border-2 border-[hsl(var(--background))]"></span>
                        </button>

                        <div className="flex items-center gap-3 pl-4 border-l border-white/10">
                            <div className="text-right">
                                <p className="text-sm font-semibold">Admin User</p>
                                <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Super Admin</p>
                            </div>
                            <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                                <User className="text-white w-5 h-5" />
                            </div>
                        </div>
                    </div>
                </header>

                {/* Dynamic Content */}
                <div className="space-y-6">
                    <Outlet />
                </div>

                {/* Background Accents */}
                <div className="fixed top-[-10%] right-[-10%] w-[500px] h-[500px] bg-cyan-500/10 blur-[120px] rounded-full -z-10 pointer-events-none"></div>
                <div className="fixed bottom-[-10%] left-[20%] w-[600px] h-[600px] bg-indigo-500/5 blur-[150px] rounded-full -z-10 pointer-events-none"></div>
            </main>
        </div>
    );
};

export default DashboardLayout;
