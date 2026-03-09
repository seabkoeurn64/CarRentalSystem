import React, { useState, useEffect } from 'react';
import { Plus, Car as CarIcon, Filter, Trash2, Edit2 } from 'lucide-react';
import DataTable from '../components/DataTable';
import Badge from '../components/Badge';
import Modal from '../components/Modal';
import { carService } from '../utils/api';

const statusVariants = {
    Available: 'emerald',
    Rented: 'indigo',
    Maintenance: 'rose',
};

const getColumns = (onEdit, onDelete) => [
    {
        header: 'Vehicle Model',
        accessor: 'model',
        render: (val, row) => (
            <div className="flex items-center gap-3">
                <div className="w-14 h-10 rounded-lg overflow-hidden border border-white/10 bg-white/5">
                    {row.imageUrl ? (
                        <img
                            src={row.imageUrl}
                            alt={val}
                            className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                        />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center">
                            <CarIcon className="w-5 h-5 text-cyan-400/50" />
                        </div>
                    )}
                </div>
                <div className="flex flex-col">
                    <span className="font-bold text-white tracking-tight">{row.brand} {val}</span>
                    <span className="text-[10px] text-muted-foreground uppercase tracking-widest">{row.category || 'Standard'}</span>
                </div>
            </div>
        )
    },
    {
        header: 'Price/Day',
        accessor: 'pricePerDay',
        render: (val) => (
            <div className="flex flex-col">
                <span className="font-mono font-bold text-emerald-400">${val?.toLocaleString()}</span>
                <span className="text-[9px] text-muted-foreground uppercase font-medium">Daily Rate</span>
            </div>
        )
    },
    {
        header: 'Status',
        accessor: 'available',
        render: (val) => (
            <Badge variant={val ? 'emerald' : 'rose'}>
                {val ? 'AVAILABLE' : 'RENTED'}
            </Badge>
        )
    },
    {
        header: 'Rating',
        accessor: 'rating',
        render: (val) => (
            <div className="flex items-center gap-1">
                <span className="text-xs font-bold text-amber-400">{val || '4.8'}</span>
                <span className="text-[10px] text-muted-foreground">★</span>
            </div>
        )
    },
    {
        header: 'Actions',
        accessor: 'id',
        render: (id, row) => (
            <div className="flex items-center gap-2">
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        onEdit(row);
                    }}
                    className="p-2 hover:bg-cyan-500/10 rounded-xl text-muted-foreground hover:text-cyan-400 transition-all border border-transparent hover:border-cyan-500/20"
                >
                    <Edit2 className="w-4 h-4" />
                </button>
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        onDelete(id);
                    }}
                    className="p-2 hover:bg-rose-500/10 rounded-xl text-muted-foreground hover:text-rose-400 transition-all border border-transparent hover:border-rose-500/20"
                >
                    <Trash2 className="w-4 h-4" />
                </button>
            </div>
        )
    }
];

const Vehicles = () => {
    const [vehicles, setVehicles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [editingVehicle, setEditingVehicle] = useState(null);

    const [formData, setFormData] = useState({
        brand: '',
        model: '',
        category: 'Sedan',
        pricePerDay: '',
        imageUrl: '',
        description: '',
    });

    const fetchVehicles = async () => {
        try {
            const response = await carService.getAll();
            setVehicles(response.data);
        } catch (error) {
            console.error('Failed to fetch vehicles:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchVehicles();
    }, []);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleEdit = (vehicle) => {
        setEditingVehicle(vehicle);
        setFormData({
            brand: vehicle.brand,
            model: vehicle.model,
            category: vehicle.category || 'Sedan',
            pricePerDay: vehicle.pricePerDay.toString(),
            imageUrl: vehicle.imageUrl || '',
            description: vehicle.description || '',
        });
        setIsModalOpen(true);
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this vehicle?')) return;

        try {
            await carService.delete(id);
            fetchVehicles(); // Refresh
        } catch (error) {
            console.error('Failed to delete vehicle:', error);
            alert('Failed to delete vehicle. It may be linked to active bookings.');
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            const data = {
                ...formData,
                pricePerDay: parseFloat(formData.pricePerDay),
                available: editingVehicle ? editingVehicle.available : true,
                rating: editingVehicle ? editingVehicle.rating : 4.8
            };

            if (editingVehicle) {
                await carService.update(editingVehicle.id, data);
            } else {
                await carService.create(data);
            }

            setIsModalOpen(false);
            setEditingVehicle(null);
            setFormData({
                brand: '',
                model: '',
                category: 'Sedan',
                pricePerDay: '',
                imageUrl: '',
                description: '',
            });
            fetchVehicles(); // Refresh list
        } catch (error) {
            console.error('Failed to save vehicle:', error);
            alert('Failed to save vehicle. Please try again.');
        } finally {
            setIsSubmitting(false);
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
                    <h2 className="text-4xl font-black tracking-tight mb-2 premium-gradient-text">VEHICLE FLEET</h2>
                    <p className="text-muted-foreground text-sm font-medium uppercase tracking-widest">Inventory control & maintenance tracking</p>
                </div>

                <div className="flex gap-3">
                    <button className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-xs font-bold hover:bg-white/10 transition-all">
                        <Filter className="w-4 h-4" />
                        Advanced Filter
                    </button>
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="premium-button flex items-center gap-2"
                    >
                        <Plus className="w-4 h-4" />
                        Add Vehicle
                    </button>
                </div>
            </div>

            <DataTable
                title="Fleet Status Overview"
                columns={getColumns(handleEdit, handleDelete)}
                data={vehicles}
                searchPlaceholder="Filter by brand, model or category..."
            />

            <Modal
                isOpen={isModalOpen}
                onClose={() => {
                    setIsModalOpen(false);
                    setEditingVehicle(null);
                }}
                title={editingVehicle ? "EDIT VEHICLE DETAILS" : "REGISTER NEW VEHICLE"}
                size="md"
            >
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Brand</label>
                            <input
                                required
                                name="brand"
                                value={formData.brand}
                                onChange={handleInputChange}
                                placeholder="e.g. Tesla"
                                className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-cyan-500/50 transition-all"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Model</label>
                            <input
                                required
                                name="model"
                                value={formData.model}
                                onChange={handleInputChange}
                                placeholder="e.g. Model S"
                                className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-cyan-500/50 transition-all"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Category</label>
                            <select
                                name="category"
                                value={formData.category}
                                onChange={handleInputChange}
                                className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-cyan-500/50 transition-all appearance-none"
                            >
                                <option value="Sedan">Sedan</option>
                                <option value="SUV">SUV</option>
                                <option value="Luxury">Luxury</option>
                                <option value="Sports">Sports</option>
                            </select>
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Price Per Day ($)</label>
                            <input
                                required
                                type="number"
                                name="pricePerDay"
                                value={formData.pricePerDay}
                                onChange={handleInputChange}
                                placeholder="0.00"
                                className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-cyan-500/50 transition-all"
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Image URL</label>
                        <input
                            name="imageUrl"
                            value={formData.imageUrl}
                            onChange={handleInputChange}
                            placeholder="https://..."
                            className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-cyan-500/50 transition-all"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Description</label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleInputChange}
                            rows="3"
                            placeholder="Provide a premium description of the vehicle..."
                            className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-cyan-500/50 transition-all resize-none"
                        />
                    </div>

                    <div className="pt-4">
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full py-4 bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 text-white font-black uppercase tracking-widest rounded-2xl transition-all shadow-[0_12px_24px_-8px_rgba(6,182,212,0.4)] disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isSubmitting ? 'Saving...' : editingVehicle ? 'UPDATE VEHICLE' : 'REGISTER VEHICLE'}
                        </button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default Vehicles;
