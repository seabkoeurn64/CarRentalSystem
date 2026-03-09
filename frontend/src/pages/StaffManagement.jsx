import React, { useState, useEffect } from 'react';
import { UserPlus, Shield, Mail, Trash2, Edit2 } from 'lucide-react';
import DataTable from '../components/DataTable';
import Badge from '../components/Badge';
import Modal from '../components/Modal';
import { staffService } from '../utils/api';

const roleColors = {
    'ROLE_ADMIN': 'text-purple-400 bg-purple-500/10 border-purple-500/20',
    'ROLE_MANAGER': 'text-blue-400 bg-blue-500/10 border-blue-500/20',
    'ROLE_STAFF': 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20',
    'ROLE_USER': 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
};

const getColumns = (onEdit, onDelete) => [
    {
        header: 'Profile',
        accessor: 'fullName',
        render: (val, row) => (
            <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl overflow-hidden border border-white/10 flex items-center justify-center bg-white/5 shadow-lg relative group">
                    {row.imageUrl ? (
                        <img
                            src={row.imageUrl}
                            alt={val}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                    ) : (
                        <div className="w-full h-full bg-gradient-to-br from-indigo-500/30 to-purple-500/30 flex items-center justify-center font-bold text-xs uppercase text-white">
                            {val ? val.split(' ').map(n => n[0]).join('') : '??'}
                        </div>
                    )}
                </div>
                <div className="flex flex-col">
                    <span className="font-bold text-white tracking-tight">{val || 'Unnamed Staff'}</span>
                    <span className="text-[10px] text-muted-foreground uppercase opacity-70">ID: ST-{row.stID || row.id}</span>
                </div>
            </div>
        )
    },
    {
        header: 'Position',
        accessor: 'position',
        render: (val) => (
            <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border text-[10px] font-black uppercase tracking-widest ${roleColors[val] || 'text-muted-foreground border-white/10 bg-white/5'}`}>
                <Shield className="w-3 h-3" />
                {val || 'STAFF'}
            </div>
        )
    },
    {
        header: 'DOB',
        accessor: 'dob',
        render: (val) => <span className="text-xs font-semibold text-muted-foreground uppercase">{val || 'N/A'}</span>
    },
    {
        header: 'Salary',
        accessor: 'salary',
        render: (val) => <span className="text-xs font-mono font-bold text-cyan-400">${val?.toLocaleString() || '0'}</span>
    },
    {
        header: 'Status',
        accessor: 'stopWork',
        render: (val) => (
            <div className="flex items-center gap-2">
                <span className={`w-1.5 h-1.5 rounded-full ${val ? 'bg-rose-500 animate-pulse' : 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]'}`}></span>
                <span className={`text-[10px] font-bold uppercase tracking-widest ${val ? 'text-rose-400' : 'text-emerald-400'}`}>
                    {val ? 'INACTIVE' : 'ACTIVE'}
                </span>
            </div>
        )
    },
    {
        header: 'Actions',
        accessor: 'stID',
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
                        onDelete(id || row.id);
                    }}
                    className="p-2 hover:bg-rose-500/10 rounded-xl text-muted-foreground hover:text-rose-400 transition-all border border-transparent hover:border-rose-500/20"
                >
                    <Trash2 className="w-4 h-4" />
                </button>
            </div>
        )
    }
];

const StaffManagement = () => {
    const [staff, setStaff] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [editingStaff, setEditingStaff] = useState(null);

    const [formData, setFormData] = useState({
        fullName: '',
        position: 'ROLE_STAFF',
        dob: '',
        salary: '',
        stopWork: false,
        imageUrl: ''
    });

    const fetchStaff = async () => {
        try {
            const response = await staffService.getAll();
            setStaff(response.data);
        } catch (error) {
            console.error('Failed to fetch staff:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchStaff();
    }, []);

    const handleEdit = (member) => {
        setEditingStaff(member);
        setFormData({
            fullName: member.fullName,
            position: member.position,
            dob: member.dob || '',
            salary: member.salary.toString(),
            stopWork: member.stopWork || false,
            imageUrl: member.imageUrl || ''
        });
        setIsModalOpen(true);
    };

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Terminate staff access? This action is tracked.')) return;
        try {
            await staffService.delete(id);
            fetchStaff();
        } catch (error) {
            console.error('Failed to delete staff:', error);
            alert('Failed to delete staff member.');
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            const data = {
                ...formData,
                salary: parseFloat(formData.salary || 0)
            };

            const staffId = editingStaff?.stID || editingStaff?.id;

            if (editingStaff) {
                await staffService.update(staffId, data);
            } else {
                await staffService.create(data);
            }

            setIsModalOpen(false);
            setEditingStaff(null);
            setFormData({
                fullName: '',
                position: 'ROLE_STAFF',
                dob: '',
                salary: '',
                stopWork: false,
                imageUrl: ''
            });
            fetchStaff();
        } catch (error) {
            console.error('Failed to save staff:', error);
            alert('Failed to save staff member.');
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
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-4xl font-black tracking-tight mb-2 premium-gradient-text">STAFF DIRECTORY</h2>
                    <p className="text-muted-foreground text-sm font-medium uppercase tracking-[0.2em]">Team management & access control</p>
                </div>

                <div className="flex gap-3">
                    <button className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-xs font-bold hover:bg-white/10 transition-all">
                        <Mail className="w-4 h-4" />
                        Bulk Communication
                    </button>
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="premium-button flex items-center gap-2"
                    >
                        <UserPlus className="w-4 h-4" />
                        Invite Member
                    </button>
                </div>
            </div>

            <DataTable
                title="Administrative Team"
                columns={getColumns(handleEdit, handleDelete)}
                data={staff}
                searchPlaceholder="Find staff by name, role or position..."
            />

            <Modal
                isOpen={isModalOpen}
                onClose={() => {
                    setIsModalOpen(false);
                    setEditingStaff(null);
                }}
                title={editingStaff ? "EDIT STAFF MEMBER" : "REGISTER STAFF MEMBER"}
                size="md"
            >
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Full Name</label>
                        <input
                            required
                            name="fullName"
                            value={formData.fullName}
                            onChange={handleInputChange}
                            placeholder="e.g. Alice Wonderland"
                            className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-cyan-500/50 transition-all font-bold"
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Access Role</label>
                            <select
                                name="position"
                                value={formData.position}
                                onChange={handleInputChange}
                                className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-cyan-500/50 transition-all appearance-none font-bold"
                            >
                                <option value="ROLE_STAFF">STAFF</option>
                                <option value="ROLE_MANAGER">MANAGER</option>
                                <option value="ROLE_ADMIN">ADMINISTRATOR</option>
                            </select>
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Monthly Salary ($)</label>
                            <input
                                required
                                type="number"
                                name="salary"
                                value={formData.salary}
                                onChange={handleInputChange}
                                placeholder="2500"
                                className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-cyan-500/50 transition-all font-mono"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Date of Birth</label>
                            <input
                                type="date"
                                name="dob"
                                value={formData.dob}
                                onChange={handleInputChange}
                                className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-cyan-500/50 transition-all font-bold"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Profile Image URL</label>
                            <input
                                name="imageUrl"
                                value={formData.imageUrl}
                                onChange={handleInputChange}
                                placeholder="https://..."
                                className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-cyan-500/50 transition-all"
                            />
                        </div>
                    </div>

                    <div className="pt-4">
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className={`w-full py-4 bg-gradient-to-r ${editingStaff ? 'from-cyan-600 to-indigo-600' : 'from-indigo-600 to-purple-600'} hover:opacity-90 text-white font-black uppercase tracking-widest rounded-2xl transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed`}
                        >
                            {isSubmitting ? 'Saving...' : editingStaff ? 'UPDATE MEMBER ACCESS' : 'ENABLE STAFF ACCESS'}
                        </button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default StaffManagement;
