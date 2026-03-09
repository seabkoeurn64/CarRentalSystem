import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Car as CarIcon, Gauge, Fuel, Users, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { carService } from '../utils/api';

const Catalog = () => {
    const [cars, setCars] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [filter, setFilter] = useState('All');

    useEffect(() => {
        const fetchCars = async () => {
            try {
                const response = await carService.getAll();
                setCars(response.data);
            } catch (error) {
                console.error('Failed to fetch cars:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchCars();
    }, []);

    const categories = ['All', 'Sedan', 'SUV', 'Luxury', 'Sports'];

    const filteredCars = cars.filter(car => {
        const matchesSearch = (car.brand?.toLowerCase() || '').includes(searchQuery.toLowerCase()) ||
            (car.model?.toLowerCase() || '').includes(searchQuery.toLowerCase());
        const matchesFilter = filter === 'All' || car.category === filter;
        return matchesSearch && matchesFilter;
    });

    if (loading) {
        return (
            <div className="flex items-center justify-center h-screen bg-background">
                <div className="w-12 h-12 border-4 border-cyan-500/20 border-t-cyan-500 rounded-full animate-spin"></div>
            </div>
        );
    }

    return (
        <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row items-end justify-between gap-8 mb-16">
                <div>
                    <span className="text-cyan-400 text-[10px] font-black uppercase tracking-[0.4em] mb-3 block">Premium Selection</span>
                    <h1 className="text-4xl md:text-6xl font-black tracking-tighter uppercase italic">The Elite <span className="premium-gradient-text">Fleet</span></h1>
                </div>

                <div className="flex flex-col md:flex-row gap-4 w-full md:w-auto">
                    <div className="relative group">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-cyan-400 transition-colors" />
                        <input
                            type="text"
                            placeholder="BMW, Mercedes, Tesla..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="bg-white/5 border border-white/10 rounded-2xl px-12 py-3 text-xs focus:outline-none focus:border-cyan-500/50 w-full md:w-64 transition-all"
                        />
                    </div>
                </div>
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-2 mb-12">
                {categories.map((cat) => (
                    <button
                        key={cat}
                        onClick={() => setFilter(cat)}
                        className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border ${filter === cat
                            ? 'bg-cyan-500 border-cyan-400 text-white shadow-[0_0_20px_rgba(6,182,212,0.4)]'
                            : 'bg-white/5 border-white/10 text-muted-foreground hover:bg-white/10'
                            }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {/* Car Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <AnimatePresence mode='popLayout'>
                    {filteredCars.map((car, index) => (
                        <Link to={`/car/${car.id}`} key={car.id}>
                            <motion.div
                                layout
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ delay: index * 0.1 }}
                                className="glass-card rounded-[2.5rem] overflow-hidden group border-white/5 hover:border-cyan-500/30 transition-all shadow-2xl h-full flex flex-col"
                            >
                                <div className="aspect-[16/10] overflow-hidden relative">
                                    <img
                                        src={car.imageUrl || 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=800'}
                                        alt={car.model}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                    />
                                    <div className="absolute top-4 right-4 translate-y-[-10px] opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all">
                                        <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border border-white/10 backdrop-blur-md ${car.available ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'}`}>
                                            {car.available ? 'Available' : 'Booked'}
                                        </span>
                                    </div>
                                </div>

                                <div className="p-8 flex-1 flex flex-col">
                                    <div className="flex justify-between items-start mb-6">
                                        <div>
                                            <p className="text-[10px] text-cyan-400 font-black uppercase tracking-widest mb-1">{car.brand}</p>
                                            <h3 className="text-xl font-black text-white tracking-tight uppercase italic">{car.model}</h3>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-[10px] text-muted-foreground uppercase font-black">Daily Rate</p>
                                            <p className="text-2xl font-black italic text-white">${car.pricePerDay}</p>
                                        </div>
                                    </div>

                                    <div className="h-px bg-white/5 my-6"></div>

                                    <div className="flex items-center justify-between mt-auto">
                                        <div className="flex gap-4">
                                            <div className="flex flex-col items-center gap-1">
                                                <Users className="w-3.5 h-3.5 text-muted-foreground" />
                                                <span className="text-[8px] font-black text-muted-foreground uppercase">5 Seats</span>
                                            </div>
                                            <div className="flex flex-col items-center gap-1">
                                                <Fuel className="w-3.5 h-3.5 text-muted-foreground" />
                                                <span className="text-[8px] font-black text-muted-foreground uppercase">Petrol</span>
                                            </div>
                                        </div>
                                        <button className="text-[10px] font-black uppercase tracking-[0.2em] text-cyan-400 group-hover:text-white transition-colors flex items-center gap-2">
                                            View Specs <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-all" />
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        </Link>
                    ))}
                </AnimatePresence>
            </div>

            {filteredCars.length === 0 && (
                <div className="py-20 text-center glass-card rounded-[3rem] border-white/5 mt-12">
                    <CarIcon className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-20" />
                    <p className="text-muted-foreground font-black uppercase tracking-widest text-[10px]">No vehicles matching your criteria were found.</p>
                </div>
            )}
        </div>
    );
};

export default Catalog;
