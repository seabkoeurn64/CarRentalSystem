import React, { useState, useEffect } from 'react';
import { Plus, Mail } from 'lucide-react';
import DataTable from '../components/DataTable';
import { bookingService } from '../utils/api';

const statusStyles = {
    CONFIRMED: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    PENDING: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    COMPLETED: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
    CANCELLED: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
    RENTED: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
};

const getColumns = (onStatusUpdate) => [
    {
        header: 'ID',
        accessor: 'id',
        render: (val) => <span className="font-bold text-cyan-400">#BK-{val}</span>
    },
    {
        header: 'Customer',
        accessor: 'user',
        render: (val) => (
            <div className="flex flex-col">
                <span className="font-semibold text-white">{val?.username || 'Guest'}</span>
                <span className="text-[10px] text-muted-foreground uppercase">{val?.email || 'N/A'}</span>
            </div>
        )
    },
    {
        header: 'Vehicle',
        accessor: 'car',
        render: (val) => (
            <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center">
                    <span className="text-[10px] font-bold">🚙</span>
                </div>
                <span className="text-sm font-medium">{val ? `${val.brand} ${val.model}` : 'Unknown Car'}</span>
            </div>
        )
    },
    {
        header: 'Dates',
        accessor: 'startDate',
        render: (val, row) => (
            <div className="flex flex-col">
                <span className="text-xs font-bold text-white">{val}</span>
                <span className="text-[10px] text-muted-foreground uppercase tracking-tighter">to {row.endDate}</span>
            </div>
        )
    },
    {
        header: 'Amount',
        accessor: 'totalPrice',
        render: (val) => <span className="font-mono font-bold text-white">${val?.toLocaleString()}</span>
    },
    {
        header: 'Status',
        accessor: 'status',
        render: (val) => (
            <span className={`px-2 py-0.5 rounded-full text-[10px] font-black border tracking-widest ${statusStyles[val] || 'bg-white/5 text-muted-foreground'}`}>
                {(val || 'UNKNOWN').toUpperCase()}
            </span>
        )
    },
    {
        header: 'Actions',
        accessor: 'status',
        render: (status, row) => (
            <div className="flex items-center gap-1">
                {status === 'PENDING' && (
                    <button
                        onClick={(e) => { e.stopPropagation(); onStatusUpdate(row.id, 'CONFIRMED'); }}
                        className="p-1.5 hover:bg-emerald-500/10 rounded-lg text-emerald-400 transition-all border border-transparent hover:border-emerald-500/20 text-[9px] font-black uppercase"
                    >
                        Confirm
                    </button>
                )}
                {status === 'CONFIRMED' && (
                    <button
                        onClick={(e) => { e.stopPropagation(); onStatusUpdate(row.id, 'RENTED'); }}
                        className="p-1.5 hover:bg-blue-500/10 rounded-lg text-blue-400 transition-all border border-transparent hover:border-blue-500/20 text-[9px] font-black uppercase"
                    >
                        Rent Out
                    </button>
                )}
                {status === 'RENTED' && (
                    <button
                        onClick={(e) => { e.stopPropagation(); onStatusUpdate(row.id, 'COMPLETED'); }}
                        className="p-1.5 hover:bg-indigo-500/10 rounded-lg text-indigo-400 transition-all border border-transparent hover:border-indigo-500/20 text-[9px] font-black uppercase"
                    >
                        Return
                    </button>
                )}
                {['PENDING', 'CONFIRMED'].includes(status) && (
                    <button
                        onClick={(e) => { e.stopPropagation(); onStatusUpdate(row.id, 'CANCELLED'); }}
                        className="p-1.5 hover:bg-rose-500/10 rounded-lg text-rose-400 transition-all border border-transparent hover:border-rose-500/20 text-[9px] font-black uppercase"
                    >
                        Cancel
                    </button>
                )}
            </div>
        )
    }
];

const Bookings = () => {
    const [bookings, setBookings] = useState([]);
    const [users, setUsers] = useState([]);
    const [cars, setCars] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [formData, setFormData] = useState({
        userId: '',
        carId: '',
        startDate: '',
        endDate: '',
        totalPrice: 0
    });

    const fetchBookings = async () => {
        try {
            const response = await bookingService.getAll();
            setBookings(response.data);
        } catch (error) {
            console.error('Failed to fetch bookings:', error);
        }
    };

    const fetchData = async () => {
        try {
            const [usersRes, carsRes] = await Promise.all([
                userService.getAll(),
                carService.getAll()
            ]);
            setUsers(usersRes.data);
            setCars(carsRes.data.filter(car => car.available));
        } catch (error) {
            console.error('Failed to fetch secondary data:', error);
        }
    };

    useEffect(() => {
        const init = async () => {
            await Promise.all([fetchBookings(), fetchData()]);
            setLoading(false);
        };
        init();
    }, []);

    useEffect(() => {
        if (formData.startDate && formData.endDate && formData.carId) {
            const car = cars.find(c => c.id === parseInt(formData.carId));
            if (car) {
                const start = new Date(formData.startDate);
                const end = new Date(formData.endDate);
                const days = Math.max(1, Math.ceil((end - start) / (1000 * 60 * 60 * 24)));
                setFormData(prev => ({ ...prev, totalPrice: days * car.pricePerDay }));
            }
        }
    }, [formData.startDate, formData.endDate, formData.carId, cars]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await bookingService.create({
                user: { id: parseInt(formData.userId) },
                car: { id: parseInt(formData.carId) },
                startDate: formData.startDate,
                endDate: formData.endDate,
                totalPrice: formData.totalPrice,
                status: 'CONFIRMED'
            });
            setIsModalOpen(false);
            fetchBookings();
            setFormData({ userId: '', carId: '', startDate: '', endDate: '', totalPrice: 0 });
        } catch (error) {
            console.error('Failed to create booking:', error);
        }
    };

    const handleStatusUpdate = async (id, newStatus) => {
        try {
            await bookingService.updateStatus(id, newStatus);
            fetchBookings(); // Refresh data
        } catch (error) {
            console.error('Failed to update status:', error);
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-full">
                <div className="w-12 h-12 border-4 border-cyan-500/20 border-t-cyan-500 rounded-full animate-spin"></div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-4xl font-black tracking-tight mb-2 premium-gradient-text">BOOKINGS</h2>
                    <p className="text-muted-foreground text-sm font-medium uppercase tracking-widest">Revenue management & order processing</p>
                </div>

                <div className="flex gap-3">
                    <button className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-xs font-bold hover:bg-white/10 transition-all">
                        <Mail className="w-4 h-4" />
                        Send Reminders
                    </button>
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="premium-button flex items-center gap-2"
                    >
                        <Plus className="w-4 h-4" />
                        Create Booking
                    </button>
                </div>
            </div>

            <DataTable
                title="Active Rent Details"
                columns={getColumns(handleStatusUpdate)}
                data={bookings}
                searchPlaceholder="Filter by name, ID or vehicle..."
            />

            {/* Create Booking Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
                    <div className="glass-card w-full max-w-lg rounded-3xl overflow-hidden border border-white/10 shadow-2xl animate-in zoom-in duration-300">
                        <div className="bg-gradient-to-r from-cyan-600/20 to-indigo-600/20 p-8 border-b border-white/10">
                            <h3 className="text-2xl font-black italic premium-gradient-text tracking-tighter">NEW RESERVATION</h3>
                            <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold mt-1">Manual booking entry system</p>
                        </div>

                        <form onSubmit={handleSubmit} className="p-8 space-y-6">
                            <div className="grid grid-cols-1 gap-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Select Customer</label>
                                    <select
                                        name="userId"
                                        required
                                        value={formData.userId}
                                        onChange={handleInputChange}
                                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-cyan-500/50 transition-all text-white"
                                    >
                                        <option value="" className="bg-zinc-900">Choose a user...</option>
                                        {users.map(user => (
                                            <option key={user.id} value={user.id} className="bg-zinc-900">{user.username} ({user.email})</option>
                                        ))}
                                    </select>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Select Vehicle</label>
                                    <select
                                        name="carId"
                                        required
                                        value={formData.carId}
                                        onChange={handleInputChange}
                                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-cyan-500/50 transition-all text-white"
                                    >
                                        <option value="" className="bg-zinc-900">Choose a vehicle...</option>
                                        {cars.map(car => (
                                            <option key={car.id} value={car.id} className="bg-zinc-900">{car.brand} {car.model} - ${car.pricePerDay}/day</option>
                                        ))}
                                    </select>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Start Date</label>
                                        <input
                                            type="date"
                                            name="startDate"
                                            required
                                            value={formData.startDate}
                                            onChange={handleInputChange}
                                            className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-cyan-500/50 transition-all text-white [color-scheme:dark]"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">End Date</label>
                                        <input
                                            type="date"
                                            name="endDate"
                                            required
                                            value={formData.endDate}
                                            onChange={handleInputChange}
                                            className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-cyan-500/50 transition-all text-white [color-scheme:dark]"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="p-4 bg-cyan-500/10 border border-cyan-500/20 rounded-2xl flex items-center justify-between">
                                <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">Estimated Total</span>
                                <span className="text-xl font-black text-white">${formData.totalPrice.toLocaleString()}</span>
                            </div>

                            <div className="flex gap-3 pt-4">
                                <button
                                    type="button"
                                    onClick={() => setIsModalOpen(false)}
                                    className="flex-1 py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl transition-all text-[10px] font-black uppercase tracking-widest"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="flex-[2] py-4 shadow-lg shadow-cyan-500/20 bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white rounded-2xl transition-all text-[10px] font-black uppercase tracking-[0.2em]"
                                >
                                    Confirm Reservation
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Bookings;
