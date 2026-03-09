import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
    DollarSign,
    Users,
    Car as CarIcon,
    Clock,
    ArrowRight,
    MoreVertical,
    User as UserIcon
} from 'lucide-react';
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from 'recharts';
import StatCard from '../components/StatCard';
import { bookingService, carService } from '../utils/api';

const chartData = [
    { name: 'Mon', revenue: 4500, bookings: 12 },
    { name: 'Tue', revenue: 5200, bookings: 18 },
    { name: 'Wed', revenue: 4800, bookings: 15 },
    { name: 'Thu', revenue: 6100, bookings: 22 },
    { name: 'Fri', revenue: 5900, bookings: 20 },
    { name: 'Sat', revenue: 7500, bookings: 28 },
    { name: 'Sun', revenue: 8200, bookings: 32 },
];

const RecentBookingRow = ({ customer, car, amount, date }) => (
    <div className="flex items-center justify-between p-4 hover:bg-white/5 rounded-xl transition-all duration-300 group border border-transparent hover:border-white/5">
        <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-white/10 to-white/5 flex items-center justify-center border border-white/10">
                <UserIcon className="w-5 h-5 text-indigo-400" />
            </div>
            <div>
                <p className="text-sm font-semibold">{customer}</p>
                <p className="text-xs text-muted-foreground">{car}</p>
            </div>
        </div>
        <div className="text-right">
            <p className="text-sm font-bold text-white">${amount}</p>
            <p className="text-[10px] uppercase tracking-wider text-muted-foreground">{date}</p>
        </div>
    </div>
);

const Dashboard = () => {
    const [stats, setStats] = useState({
        revenue: 0,
        activeRentals: 0,
        customers: 0,
        pending: 0
    });
    const [recentBookings, setRecentBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const [bookingsRes, carsRes] = await Promise.all([
                    bookingService.getAll(),
                    carService.getAll()
                ]);

                const bookings = bookingsRes.data;
                const totalRevenue = bookings.reduce((sum, b) => sum + (b.totalPrice || 0), 0);
                const activeRentals = bookings.filter(b => b.status === 'CONFIRMED' || b.status === 'RENTED').length;
                const pending = bookings.filter(b => b.status === 'PENDING').length;

                // Simple aggregate for customers (unique users in bookings)
                const uniqueUsers = new Set(bookings.map(b => b.user?.id)).size;

                setStats({
                    revenue: totalRevenue,
                    activeRentals,
                    customers: uniqueUsers,
                    pending
                });

                setRecentBookings(bookings.slice(0, 4));
            } catch (error) {
                console.error('Failed to fetch dashboard data:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();
    }, []);

    if (loading) {
        return (
            <div className="flex items-center justify-center h-full">
                <div className="w-12 h-12 border-4 border-cyan-500/20 border-t-cyan-500 rounded-full animate-spin"></div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-4xl font-black tracking-tight mb-2 premium-gradient-text">DASHBOARD</h2>
                <div className="flex items-center gap-2 text-muted-foreground">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                    <span className="text-xs font-medium uppercase tracking-[0.2em]">System Online: All services operational</span>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                    title="Total Revenue"
                    value={`$${stats.revenue.toLocaleString()}`}
                    change="+12.5%"
                    trend="up"
                    icon={DollarSign}
                    color="cyan"
                />
                <StatCard
                    title="Active Rentals"
                    value={stats.activeRentals.toString()}
                    change="+4.2%"
                    trend="up"
                    icon={CarIcon}
                    color="indigo"
                />
                <StatCard
                    title="New Customers"
                    value={stats.customers.toString()}
                    change="-2.1%"
                    trend="down"
                    icon={Users}
                    color="emerald"
                />
                <StatCard
                    title="Pending Bookings"
                    value={stats.pending.toString()}
                    change="+8.3%"
                    trend="up"
                    icon={Clock}
                    color="rose"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Revenue Chart */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    className="lg:col-span-2 glass-card rounded-2xl p-8"
                >
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h3 className="text-xl font-bold tracking-tight">Revenue Analytics</h3>
                            <p className="text-sm text-muted-foreground">Weekly performance overview</p>
                        </div>
                        <div className="flex gap-2">
                            <button className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-xs font-semibold hover:bg-white/10 transition-all">Month</button>
                            <button className="px-4 py-2 bg-gradient-to-r from-cyan-500/20 to-indigo-500/20 border border-cyan-500/30 rounded-xl text-xs font-semibold text-cyan-400">Week</button>
                        </div>
                    </div>

                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={chartData}>
                                <defs>
                                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ffffff10" />
                                <XAxis
                                    dataKey="name"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: '#94a3b8', fontSize: 12 }}
                                    dy={10}
                                />
                                <YAxis
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: '#94a3b8', fontSize: 12 }}
                                    dx={-10}
                                />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#09090b', border: '1px solid #ffffff10', borderRadius: '12px' }}
                                    itemStyle={{ color: '#06b6d4' }}
                                />
                                <Area
                                    type="monotone"
                                    dataKey="revenue"
                                    stroke="#06b6d4"
                                    strokeWidth={3}
                                    fillOpacity={1}
                                    fill="url(#colorRevenue)"
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>

                {/* Recent Activity */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                    className="glass-card rounded-2xl p-8 flex flex-col"
                >
                    <div className="flex items-center justify-between mb-8">
                        <h3 className="text-xl font-bold tracking-tight">Recent Activity</h3>
                        <button className="p-2 hover:bg-white/5 rounded-lg transition-colors">
                            <MoreVertical className="w-5 h-5 text-muted-foreground" />
                        </button>
                    </div>

                    <div className="space-y-2 flex-1">
                        {recentBookings.length > 0 ? (
                            recentBookings.map((booking) => (
                                <RecentBookingRow
                                    key={booking.id}
                                    customer={booking.user?.username || 'Guest'}
                                    car={`${booking.car?.brand} ${booking.car?.model}`}
                                    amount={booking.totalPrice?.toLocaleString() || '0'}
                                    date={new Date(booking.startDate).toLocaleDateString()}
                                />
                            ))
                        ) : (
                            <p className="text-xs text-muted-foreground text-center py-10">No recent activity detected.</p>
                        )}
                    </div>

                    <button className="mt-8 flex items-center justify-center gap-2 w-full py-4 bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/10 rounded-2xl transition-all duration-300 group">
                        <span className="text-sm font-bold uppercase tracking-widest">View All Bookings</span>
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </button>
                </motion.div>
            </div>
        </div>
    );
};

export default Dashboard;
