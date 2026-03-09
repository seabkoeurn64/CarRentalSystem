import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Shield, Zap, Star, ShieldCheck, Clock4 } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div className="flex flex-col">
            {/* Hero Section */}
            <section className="relative h-screen flex items-center justify-center overflow-hidden">
                {/* Background Overlay */}
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center">
                    <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-background"></div>
                </div>

                <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="text-cyan-400 text-xs font-black uppercase tracking-[0.4em] mb-6 block">Premium Car Rental Experience</span>
                        <h1 className="text-6xl md:text-8xl font-black text-white tracking-tighter mb-8 leading-[0.9]">
                            DRIVE THE <span className="premium-gradient-text">FUTURE</span><br />
                            OF LUXURY
                        </h1>
                        <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto mb-12 font-medium">
                            Experience unparalleled sophistication. From electric performance to classic elegance, our elite fleet is curated for those who demand excellence.
                        </p>
                        <div className="flex flex-col md:flex-row gap-4 justify-center">
                            <Link to="/catalog" className="premium-button px-10 py-5 text-sm font-black uppercase tracking-widest flex items-center justify-center gap-2">
                                Explore Fleet <ArrowRight className="w-5 h-5" />
                            </Link>
                            <Link to="/#about" className="glass-card px-10 py-5 text-sm font-black uppercase tracking-widest flex items-center justify-center hover:bg-white/10 transition-all border-white/10">
                                Learn More
                            </Link>
                        </div>
                    </motion.div>
                </div>

                {/* Floating Metrics */}
                <div className="absolute bottom-12 left-1/2 -translate-x-1/2 w-full max-w-4xl grid grid-cols-3 gap-8 px-6 hidden md:grid">
                    {[
                        { label: 'Elite Vehicles', value: '150+' },
                        { label: 'Happy Clients', value: '4.8k' },
                        { label: 'Service Points', value: '24' },
                    ].map((stat, i) => (
                        <div key={i} className="glass-card p-6 rounded-2xl flex flex-col items-center border-white/5">
                            <span className="text-2xl font-black text-white tracking-tighter">{stat.value}</span>
                            <span className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">{stat.label}</span>
                        </div>
                    ))}
                </div>
            </section>

            {/* Features Section */}
            <section id="services" className="py-32 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-20">
                        <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-4 uppercase italic">Pure Excellence</h2>
                        <div className="h-1 w-20 bg-cyan-500 mx-auto"></div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                icon: ShieldCheck,
                                title: 'Ultimate Safety',
                                desc: 'Every vehicle undergoes a rigorous 150-point inspection before every journey.'
                            },
                            {
                                icon: Clock4,
                                title: '24/7 Concierge',
                                desc: 'Dedicated support team standing by day and night to assist with your needs.'
                            },
                            {
                                icon: Zap,
                                title: 'Instant Booking',
                                desc: 'Zero paperwork. Zero delay. Your keys are waiting through our premium digital access.'
                            },
                        ].map((feature, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ y: -10 }}
                                className="glass-card p-10 rounded-[2.5rem] border-white/5 group transition-all"
                            >
                                <div className="w-16 h-16 bg-gradient-to-br from-cyan-500/20 to-indigo-500/20 rounded-2xl flex items-center justify-center mb-8 border border-white/5 group-hover:border-cyan-500/50 transition-colors">
                                    <feature.icon className="w-8 h-8 text-cyan-400" />
                                </div>
                                <h3 className="text-xl font-bold mb-4 tracking-tight uppercase italic">{feature.title}</h3>
                                <p className="text-muted-foreground text-sm leading-relaxed font-medium">
                                    {feature.desc}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Banner / CTA */}
            <section className="py-20 px-6">
                <div className="max-w-7xl mx-auto glass-card rounded-[3rem] p-12 md:p-20 overflow-hidden relative border-cyan-500/20">
                    <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-indigo-500/10 to-transparent"></div>
                    <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-10">
                        <div>
                            <h2 className="text-4xl md:text-6xl font-black tracking-tighter leading-none mb-6 italic uppercase">
                                READY TO <br /><span className="text-cyan-400">COMMAND?</span>
                            </h2>
                            <p className="text-muted-foreground max-w-md text-sm md:text-base font-medium">
                                Reserve your elite experience today. Pricing starts from $80/day for premium sedans.
                            </p>
                        </div>
                        <Link to="/catalog" className="premium-button px-12 py-6 text-sm font-black uppercase tracking-[0.2em] whitespace-nowrap">
                            Check Availability
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
