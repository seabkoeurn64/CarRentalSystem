import React from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Car, User, Menu, X, Facebook, Instagram, Twitter, Phone, Mail, MapPin } from 'lucide-react';

const MainLayout = () => {
    const [isMenuOpen, setIsMenuOpen] = React.useState(false);
    const [user, setUser] = React.useState(null);
    const location = useLocation();
    const navigate = useNavigate();

    React.useEffect(() => {
        const username = localStorage.getItem('username');
        const role = localStorage.getItem('role');
        if (username) {
            setUser({ username, role });
        }
    }, [location]);

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('username');
        localStorage.removeItem('role');
        setUser(null);
        navigate('/');
    };

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Our Fleet', path: '/catalog' },
        { name: 'Services', path: '/#services' },
        { name: 'Contact', path: '/#contact' },
    ];

    return (
        <div className="min-h-screen bg-background flex flex-col">
            {/* Cinematic Navigation */}
            <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
                <div className="max-w-7xl mx-auto">
                    <div className="glass-card rounded-2xl px-6 py-3 flex items-center justify-between border-white/5 shadow-2xl backdrop-blur-2xl">
                        <Link to="/" className="flex items-center gap-2 group">
                            <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                                <Car className="text-white w-6 h-6" />
                            </div>
                            <span className="text-xl font-black tracking-tighter premium-gradient-text">LUXE DRIVE</span>
                        </Link>

                        {/* Desktop Nav */}
                        <div className="hidden md:flex items-center gap-8">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    to={link.path}
                                    className={`text-xs font-bold uppercase tracking-widest transition-colors hover:text-cyan-400 ${location.pathname === link.path ? 'text-cyan-400' : 'text-muted-foreground'
                                        }`}
                                >
                                    {link.name}
                                </Link>
                            ))}

                            {user ? (
                                <div className="flex items-center gap-4">
                                    {user.role === 'ROLE_ADMIN' && (
                                        <Link
                                            to="/admin"
                                            className="text-[10px] font-black uppercase tracking-widest px-4 py-2 bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 rounded-xl hover:bg-cyan-500/20 transition-all"
                                        >
                                            Admin Panel
                                        </Link>
                                    )}
                                    <Link to="/profile" className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all group">
                                        <User className="w-4 h-4 text-cyan-400 group-hover:scale-110 transition-transform" />
                                        <span className="text-[10px] font-black uppercase tracking-widest text-white">{user.username}</span>
                                    </Link>
                                    <button
                                        onClick={handleLogout}
                                        className="text-[10px] font-black uppercase tracking-widest text-muted-foreground hover:text-rose-400 transition-colors"
                                    >
                                        Logout
                                    </button>
                                </div>
                            ) : (
                                <Link to="/login" className="premium-button text-xs font-black uppercase tracking-widest px-6">
                                    Login
                                </Link>
                            )}
                        </div>

                        {/* Mobile Toggle */}
                        <button className="md:hidden p-2 text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                            {isMenuOpen ? <X /> : <Menu />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {isMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="md:hidden mt-4 glass-card rounded-2xl p-6 space-y-4"
                    >
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.path}
                                onClick={() => setIsMenuOpen(false)}
                                className="block text-sm font-bold uppercase tracking-widest text-white hover:text-cyan-400"
                            >
                                {link.name}
                            </Link>
                        ))}
                        <Link to="/login" className="block premium-button text-center font-black uppercase tracking-widest py-3">
                            Login
                        </Link>
                    </motion.div>
                )}
            </nav>

            {/* Main Content */}
            <main className="flex-1">
                <Outlet />
            </main>

            {/* Cinematic Footer */}
            <footer className="bg-black border-t border-white/5 pt-20 pb-10 px-6">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    <div className="space-y-6">
                        <Link to="/" className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-gradient-to-br from-cyan-500 to-indigo-600 rounded-lg flex items-center justify-center">
                                <Car className="text-white w-5 h-5" />
                            </div>
                            <span className="text-xl font-black tracking-tighter premium-gradient-text">LUXE DRIVE</span>
                        </Link>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                            Experience the pinnacle of automotive luxury. Our curated fleet of elite vehicles awaits your command. Redefining the journey, one mile at a time.
                        </p>
                        <div className="flex gap-4">
                            {[Facebook, Instagram, Twitter].map((Icon, i) => (
                                <a key={i} href="#" className="w-10 h-10 glass-card rounded-xl flex items-center justify-center hover:bg-white/10 transition-all text-muted-foreground hover:text-white">
                                    <Icon className="w-5 h-5" />
                                </a>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h4 className="text-xs font-black uppercase tracking-[0.2em] mb-8 text-white">Quick Navigation</h4>
                        <ul className="space-y-4">
                            {navLinks.map((link) => (
                                <li key={link.name}>
                                    <Link to={link.path} className="text-sm text-muted-foreground hover:text-cyan-400 transition-colors">
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-xs font-black uppercase tracking-[0.2em] mb-8 text-white">Contact Us</h4>
                        <ul className="space-y-4">
                            <li className="flex items-center gap-3 text-sm text-muted-foreground">
                                <Phone className="w-4 h-4 text-cyan-400" />
                                +1 (234) 567-890
                            </li>
                            <li className="flex items-center gap-3 text-sm text-muted-foreground">
                                <Mail className="w-4 h-4 text-cyan-400" />
                                reservations@luxedrive.com
                            </li>
                            <li className="flex items-center gap-3 text-sm text-muted-foreground">
                                <MapPin className="w-4 h-4 text-cyan-400" />
                                Beverly Hills, CA 90210
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-xs font-black uppercase tracking-[0.2em] mb-8 text-white">Newsletter</h4>
                        <NewsletterForm />
                    </div>
                </div>

                <div className="max-w-7xl mx-auto pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-[10px] text-muted-foreground/60 uppercase tracking-widest">
                        © 2024 Luxe Drive. All rights reserved. Crafting premium journeys.
                    </p>
                    <div className="flex gap-6">
                        <a href="#" className="text-[10px] text-muted-foreground/60 uppercase tracking-widest hover:text-white">Privacy</a>
                        <a href="#" className="text-[10px] text-muted-foreground/60 uppercase tracking-widest hover:text-white">Terms</a>
                    </div>
                </div>
            </footer>
        </div>
    );
};

const NewsletterForm = () => {
    const [email, setEmail] = React.useState('');
    const [joined, setJoined] = React.useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (email) {
            setJoined(true);
            setTimeout(() => setJoined(false), 3000);
            setEmail('');
        }
    };

    return (
        <form onSubmit={handleSubmit} className="relative">
            <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Ex: your@email.com"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-cyan-500/50 transition-all font-medium"
            />
            <button
                type="submit"
                className={`absolute right-2 top-2 px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${joined ? 'bg-emerald-500 text-white' : 'bg-cyan-600 hover:bg-cyan-500 text-white'
                    }`}
            >
                {joined ? 'Welcome!' : 'Join'}
            </button>
            {joined && (
                <motion.p
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute -bottom-6 left-0 text-[10px] text-emerald-400 font-bold uppercase tracking-widest"
                >
                    Exclusive access granted
                </motion.p>
            )}
        </form>
    );
};

export default MainLayout;
