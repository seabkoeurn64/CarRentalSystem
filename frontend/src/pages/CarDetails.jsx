import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    Car, Users, Fuel, Gauge, Shield, ArrowLeft,
    Calendar, CheckCircle2, ChevronRight, Star,
    Wind, Zap, MapPin
} from 'lucide-react';
import { carService, bookingService } from '../utils/api';

const CarDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [car, setCar] = useState(null);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('specs');

    // Booking State
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [bookingLoading, setBookingLoading] = useState(false);
    const [bookingSuccess, setBookingSuccess] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchCar = async () => {
            try {
                const response = await carService.getById(id);
                setCar(response.data);
            } catch (error) {
                console.error('Failed to fetch car details:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchCar();
    }, [id]);

    const calculateTotalPrice = () => {
        if (!startDate || !endDate) return 0;
        const start = new Date(startDate);
        const end = new Date(endDate);
        const diffTime = Math.abs(end - start);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) || 1;
        return diffDays * car.pricePerDay;
    };

    const handleBooking = async () => {
        const token = localStorage.getItem('token');
        if (!token) {
            navigate('/login', { state: { from: `/car/${id}`, message: 'Please login to reserve this vehicle.' } });
            return;
        }

        if (!startDate || !endDate) {
            setError('Please select both start and end dates.');
            return;
        }

        setBookingLoading(true);
        setError('');

        try {
            const userId = localStorage.getItem('userId');
            const bookingData = {
                user: { id: parseInt(userId) },
                car: { id: car.id },
                startDate,
                endDate,
                totalPrice: calculateTotalPrice(),
                status: 'PENDING'
            };

            await bookingService.create(bookingData);
            setBookingSuccess(true);
            setTimeout(() => navigate('/catalog'), 3000);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to create booking. Please try again.');
        } finally {
            setBookingLoading(false);
        }
    };

    if (loading) return (
        <div className="min-h-screen pt-32 flex items-center justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-500"></div>
        </div>
    );

    if (!car) return (
        <div className="min-h-screen pt-32 text-center">
            <h2 className="text-2xl font-black text-white uppercase italic">Vehicle record not found</h2>
            <Link to="/catalog" className="text-cyan-400 mt-4 inline-block underline font-black uppercase tracking-widest text-xs">Back to fleet</Link>
        </div>
    );

    const SpecItem = ({ icon: Icon, label, value }) => (
        <div className="flex items-center gap-4 p-4 glass-card rounded-2xl border-white/5">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-400">
                <Icon className="w-5 h-5" />
            </div>
            <div>
                <p className="text-[10px] uppercase font-black tracking-widest text-muted-foreground">{label}</p>
                <p className="text-sm font-bold text-white">{value}</p>
            </div>
        </div>
    );

    return (
        <div className="min-h-screen pt-28 pb-20 bg-background text-white px-6">
            <div className="max-w-7xl mx-auto">
                {/* Navigation Breadcrumb */}
                <Link to="/catalog" className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-muted-foreground hover:text-cyan-400 mb-8 transition-colors group">
                    <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                    Back to Fleet
                </Link>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Left Column: Media Gallery */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="space-y-6"
                    >
                        <div className="relative aspect-[16/10] rounded-[2.5rem] overflow-hidden border border-white/10 bg-white/5">
                            <img
                                src={car.imageUrl || `https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=1200`}
                                alt={car.model}
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute top-6 left-6 flex gap-3">
                                <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest backdrop-blur-md border ${car.available
                                    ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
                                    : 'bg-rose-500/20 text-rose-400 border-rose-500/30'
                                    }`}>
                                    {car.available ? 'Ready for Deployment' : 'Active Mission'}
                                </span>
                                <span className="px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest backdrop-blur-md border bg-white/10 text-white border-white/10">
                                    Premium Class
                                </span>
                            </div>
                        </div>

                        <div className="grid grid-cols-4 gap-4">
                            {[1, 2, 3, 4].map((i) => (
                                <div key={i} className="aspect-square rounded-2xl overflow-hidden border border-white/10 bg-white/5 hover:border-cyan-500/50 transition-all cursor-pointer">
                                    <img
                                        src={`https://images.unsplash.com/photo-1542362567-b052fd13a16a?auto=format&fit=crop&q=80&w=300`}
                                        alt="Interior view"
                                        className="w-full h-full object-cover opacity-50 hover:opacity-100 transition-opacity"
                                    />
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Right Column: Information & Booking */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="flex flex-col"
                    >
                        <div className="mb-8">
                            <p className="text-cyan-400 text-xs font-black uppercase tracking-[0.3em] mb-3">{car.category}</p>
                            <h1 className="text-5xl font-black tracking-tight uppercase italic mb-4">{car.model}</h1>
                            <div className="flex items-center gap-6">
                                <div className="flex items-center gap-2">
                                    <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                                    <span className="text-sm font-bold">4.9 (42 Reviews)</span>
                                </div>
                                <div className="h-4 w-px bg-white/10"></div>
                                <div className="flex items-center gap-2 text-muted-foreground">
                                    <MapPin className="w-4 h-4" />
                                    <span className="text-sm font-medium uppercase tracking-widest text-[10px]">Los Angeles, CA</span>
                                </div>
                            </div>
                        </div>

                        <div className="flex gap-8 mb-10 border-b border-white/5">
                            {['specs', 'description', 'reviews'].map((tab) => (
                                <button
                                    key={tab}
                                    onClick={() => setActiveTab(tab)}
                                    className={`pb-4 text-[10px] font-black uppercase tracking-[0.2em] transition-all relative ${activeTab === tab ? 'text-cyan-400' : 'text-muted-foreground hover:text-white'
                                        }`}
                                >
                                    {tab}
                                    {activeTab === tab && (
                                        <motion.div layoutId="tab-active" className="absolute bottom-0 left-0 right-0 h-0.5 bg-cyan-500 shadow-[0_0_10px_#06b6d4]" />
                                    )}
                                </button>
                            ))}
                        </div>

                        <div className="flex-1">
                            {activeTab === 'specs' && (
                                <div className="grid grid-cols-2 gap-4">
                                    <SpecItem icon={Gauge} label="Power" value="450 HP" />
                                    <SpecItem icon={Fuel} label="Fuel Type" value="Premium 98" />
                                    <SpecItem icon={Users} label="Capacity" value="2 Persons" />
                                    <SpecItem icon={Zap} label="0-100 km/h" value="3.4 Sec" />
                                    <SpecItem icon={Wind} label="Aerodynamics" value="Adaptive" />
                                    <SpecItem icon={Shield} label="Insurance" value="Full Coverage" />
                                </div>
                            )}

                            {activeTab === 'description' && (
                                <div className="space-y-6">
                                    <p className="text-muted-foreground leading-relaxed text-sm">
                                        Re-engineered for those who refuse to compromise. The {car.model} combines raw structural dominance with sophisticated interior refinement. Every detail is meticulously crafted to provide an unparalleled driving experience.
                                    </p>
                                    <ul className="space-y-3">
                                        {['Active Suspension Control', 'Pre-collision System', 'Leather Interior Package', 'Harman Kardon Audio'].map((feature, i) => (
                                            <li key={i} className="flex items-center gap-3 text-xs font-bold text-white uppercase tracking-widest">
                                                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                                                {feature}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </div>

                        <div className="mt-12 glass-card rounded-[2rem] border-white/10 overflow-hidden">
                            <div className="p-8 border-b border-white/5 bg-white/[0.02]">
                                <p className="text-[10px] uppercase font-black tracking-widest text-muted-foreground mb-4">Investment Summary</p>
                                <div className="flex items-baseline gap-2">
                                    <span className="text-4xl font-black italic">${calculateTotalPrice() || car.pricePerDay}</span>
                                    <span className="text-xs text-muted-foreground uppercase font-black">/ {startDate && endDate ? 'Total' : '24 Hours'}</span>
                                </div>
                            </div>

                            <div className="p-8 space-y-6">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <label className="text-[10px] uppercase font-black tracking-widest text-muted-foreground flex items-center gap-2">
                                            <Calendar className="w-3 h-3 text-cyan-400" /> Pickup Date
                                        </label>
                                        <input
                                            type="date"
                                            value={startDate}
                                            onChange={(e) => setStartDate(e.target.value)}
                                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-cyan-500/50 transition-all font-medium"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] uppercase font-black tracking-widest text-muted-foreground flex items-center gap-2">
                                            <Calendar className="w-3 h-3 text-cyan-400" /> Return Date
                                        </label>
                                        <input
                                            type="date"
                                            value={endDate}
                                            onChange={(e) => setEndDate(e.target.value)}
                                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-cyan-500/50 transition-all font-medium"
                                        />
                                    </div>
                                </div>

                                {error && <p className="text-[10px] font-black uppercase text-rose-400 text-center">{error}</p>}
                                {bookingSuccess && (
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        className="p-4 bg-emerald-500/20 border border-emerald-500/30 rounded-2xl text-center"
                                    >
                                        <p className="text-xs font-black uppercase text-emerald-400 tracking-widest">Mission Confirmed! Redirecting...</p>
                                    </motion.div>
                                )}

                                <button
                                    onClick={handleBooking}
                                    disabled={bookingLoading || bookingSuccess || !car.available}
                                    className={`w-full premium-button py-5 text-sm font-black uppercase tracking-[0.2em] flex items-center justify-center gap-3 group transition-all ${(!car.available) ? 'opacity-50 cursor-not-allowed grayscale' : ''
                                        }`}
                                >
                                    {bookingLoading ? 'Processing Request...' : bookingSuccess ? 'Reserved' : car.available ? 'Confirm Reservation' : 'Currently Unavailable'}
                                    {!bookingLoading && !bookingSuccess && <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />}
                                </button>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default CarDetails;
