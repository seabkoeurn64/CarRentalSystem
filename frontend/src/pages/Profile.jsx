import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    User, Mail, Phone, MapPin, Calendar,
    Clock, Package, CheckCircle2, AlertCircle,
    LogOut, Settings, Bell, ChevronRight, Car as CarIcon,
    CreditCard
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { bookingService } from '../utils/api';
import Badge from '../components/Badge';

const Profile = () => {
    const navigate = useNavigate();
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const username = localStorage.getItem('username');
    const userId = localStorage.getItem('userId');
    const role = localStorage.getItem('role');

    useEffect(() => {
        if (!userId || userId === 'undefined') {
            navigate('/login');
            return;
        }

        const fetchBookings = async () => {
            try {
                const response = await bookingService.getByUser(userId);
                setBookings(response.data);
            } catch (error) {
                console.error('Failed to fetch user bookings:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchBookings();
    }, [userId, navigate]);

    const handleLogout = () => {
        localStorage.clear();
        navigate('/');
    };

    const StatusBadge = ({ status }) => {
        const styles = {
            PENDING: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
            CONFIRMED: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
            CANCELLED: 'bg-rose-500/20 text-rose-400 border-rose-500/30',
            COMPLETED: 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30',
        };
        return (
            <span className={`px-4 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border ${styles[status]}`}>
                {status}
            </span>
        );
    };

    if (loading) return (
        <div className="min-h-screen flex items-center justify-center bg-background">
            <div className="w-12 h-12 border-4 border-cyan-500/20 border-t-cyan-500 rounded-full animate-spin"></div>
        </div>
    );

    return (
        <div className="min-h-screen bg-[hsl(var(--background))] pt-32 pb-20 px-6 relative overflow-hidden">
            {/* Background Decorative Elements */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-cyan-500/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-500/5 blur-[120px] rounded-full translate-y-1/2 -translate-x-1/2"></div>

            <div className="max-w-7xl mx-auto relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    {/* Left Sidebar: Identity & Membership */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="lg:col-span-4 space-y-8"
                    >
                        {/* Digital Membership Card */}
                        <div className="relative group perspective-1000">
                            <motion.div
                                whileHover={{ rotateY: 5, rotateX: -5 }}
                                className="glass-card rounded-[2.5rem] p-1 border-white/10 bg-gradient-to-br from-white/5 to-transparent relative overflow-hidden transition-all duration-500"
                            >
                                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-indigo-500/10 opacity-50"></div>
                                <div className="absolute -top-24 -right-24 w-48 h-48 bg-white/5 blur-3xl rounded-full"></div>

                                <div className="relative z-10 p-8 flex flex-col h-full min-h-[280px]">
                                    <div className="flex justify-between items-start mb-12">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 bg-premium-gradient rounded-xl flex items-center justify-center shadow-lg shadow-cyan-500/20">
                                                <CarIcon className="text-white w-6 h-6" />
                                            </div>
                                            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/50">Elite Access</span>
                                        </div>
                                        <div className="w-12 h-8 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center">
                                            <div className="flex gap-1">
                                                <div className="w-1.5 h-1.5 rounded-full bg-cyan-500 shadow-[0_0_8px_rgba(6,182,212,0.8)]"></div>
                                                <div className="w-1.5 h-1.5 rounded-full bg-indigo-500"></div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="mt-auto">
                                        <h2 className="text-3xl font-black uppercase italic tracking-tighter text-white mb-1 group-hover:premium-gradient-text transition-all">{username}</h2>
                                        <div className="flex items-center gap-4 mt-4">
                                            <div>
                                                <p className="text-[8px] uppercase font-black tracking-widest text-muted-foreground mb-1">Status</p>
                                                <Badge variant="primary" size="xs">{role === 'ROLE_ADMIN' ? 'SYS_ADMIN' : 'EXECUTIVE'}</Badge>
                                            </div>
                                            <div className="w-px h-8 bg-white/10"></div>
                                            <div>
                                                <p className="text-[8px] uppercase font-black tracking-widest text-muted-foreground mb-1">Missions</p>
                                                <p className="text-sm font-black italic text-white">{bookings.length}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        </div>

                        {/* Quick Contact & Actions */}
                        <div className="glass-card rounded-[2.5rem] p-8 border-white/5 space-y-6">
                            <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-cyan-400 mb-2">Comms Hub</h3>
                            <div className="space-y-3">
                                <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/[0.02] border border-white/5 group hover:bg-white/5 transition-all">
                                    <Mail className="w-4 h-4 text-muted-foreground group-hover:text-cyan-400" />
                                    <span className="text-xs font-medium text-white/70">elite.member@carrental.com</span>
                                </div>
                                <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/[0.02] border border-white/5 group hover:bg-white/5 transition-all">
                                    <Phone className="w-4 h-4 text-muted-foreground group-hover:text-indigo-400" />
                                    <span className="text-xs font-medium text-white/70">+855 12 345 678</span>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 gap-3 pt-4">
                                <button className="flex items-center justify-center gap-3 py-4 rounded-2xl bg-white/5 border border-white/10 text-[10px] font-black uppercase tracking-widest hover:cyan-500/10 hover:border-cyan-500/30 transition-all text-white group">
                                    <Settings className="w-4 h-4 group-hover:rotate-90 transition-transform duration-500" /> Security Override
                                </button>
                                <button
                                    onClick={handleLogout}
                                    className="flex items-center justify-center gap-3 py-4 rounded-2xl bg-rose-500/5 border border-rose-500/10 text-[10px] font-black uppercase tracking-widest text-rose-500/70 hover:bg-rose-500/10 hover:border-rose-500/30 transition-all"
                                >
                                    <LogOut className="w-4 h-4" /> Terminate Session
                                </button>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Column: Mission Log */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="lg:col-span-8 space-y-8"
                    >
                        <div className="flex items-end justify-between px-2">
                            <div>
                                <div className="flex items-center gap-2 mb-2">
                                    <span className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse"></span>
                                    <span className="text-[10px] font-black uppercase tracking-[0.3em] text-cyan-400">Mission Registry</span>
                                </div>
                                <h1 className="text-5xl font-black uppercase italic tracking-tighter text-white">Rental <span className="premium-gradient-text">Log</span></h1>
                            </div>
                            <div className="text-right">
                                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground mb-1">Database Integrity</p>
                                <Badge variant="indigo" size="xs">SECURE</Badge>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <AnimatePresence mode='popLayout'>
                                {bookings.length > 0 ? (
                                    bookings.map((booking, index) => (
                                        <motion.div
                                            key={booking.id}
                                            layout
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: index * 0.05 }}
                                            className="glass-card rounded-[2rem] p-6 border-white/5 hover:border-white/10 transition-all group relative overflow-hidden"
                                        >
                                            <div className="absolute top-0 left-0 w-1 h-full bg-premium-gradient opacity-0 group-hover:opacity-100 transition-all"></div>

                                            <div className="flex flex-col md:flex-row gap-8 items-center">
                                                {/* Asset Preview */}
                                                <div className="w-full md:w-56 aspect-video rounded-2xl overflow-hidden border border-white/5 bg-white/5 relative shrink-0">
                                                    <img
                                                        src={booking.car?.imageUrl || 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=400'}
                                                        alt={booking.car?.model}
                                                        className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-110"
                                                    />
                                                    <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-60"></div>
                                                    <div className="absolute bottom-3 left-4">
                                                        <p className="text-[8px] font-black uppercase tracking-widest text-cyan-400">Deployed Asset</p>
                                                        <p className="text-xs font-black text-white">{booking.car?.brand} {booking.car?.model}</p>
                                                    </div>
                                                </div>

                                                {/* Mission Stats */}
                                                <div className="flex-1 grid grid-cols-2 lg:grid-cols-4 gap-6 w-full py-2">
                                                    <div className="space-y-1">
                                                        <p className="text-[8px] font-black uppercase tracking-widest text-muted-foreground flex items-center gap-1">
                                                            <Clock className="w-2.5 h-2.5" /> Start Date
                                                        </p>
                                                        <p className="text-[11px] font-bold text-white uppercase tracking-tight">
                                                            {new Date(booking.startDate).toLocaleDateString('en-US', { day: '2-digit', month: 'short', year: 'numeric' })}
                                                        </p>
                                                    </div>

                                                    <div className="space-y-1 text-center md:text-left">
                                                        <p className="text-[8px] font-black uppercase tracking-widest text-muted-foreground flex items-center md:justify-start justify-center gap-1">
                                                            <Package className="w-2.5 h-2.5" /> Operation
                                                        </p>
                                                        <StatusBadge status={booking.status} />
                                                    </div>

                                                    <div className="space-y-1">
                                                        <p className="text-[8px] font-black uppercase tracking-widest text-muted-foreground flex items-center gap-1">
                                                            <CreditCard className="w-2.5 h-2.5" /> Total Price
                                                        </p>
                                                        <p className="text-xl font-black italic text-white tracking-widest">${booking.totalPrice?.toLocaleString()}</p>
                                                    </div>

                                                    <div className="flex items-center justify-end">
                                                        <button className="p-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-all group-hover:border-cyan-500/30">
                                                            <ChevronRight className="w-4 h-4 text-cyan-400" />
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </motion.div>
                                    ))
                                ) : (
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        className="py-24 text-center glass-card rounded-[3rem] border-white/5 bg-white/[0.01]"
                                    >
                                        <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6 border border-white/10">
                                            <CarIcon className="w-10 h-10 text-muted-foreground/30" />
                                        </div>
                                        <h3 className="text-xl font-black uppercase italic text-muted-foreground tracking-widest mb-2">No active missions</h3>
                                        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/40 mb-10 max-w-xs mx-auto">Deploy your first fleet asset to initialize mission records in the central registry.</p>
                                        <button
                                            onClick={() => navigate('/catalog')}
                                            className="premium-button px-12 py-5 text-[10px]"
                                        >
                                            Initialize Deployment
                                        </button>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
