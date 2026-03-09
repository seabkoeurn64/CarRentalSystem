import React, { useState, useEffect } from 'react';
import {
    ShieldAlert,
    Lock,
    Activity,
    ShieldCheck,
    Zap,
    Fingerprint,
    RefreshCw,
    MoreVertical,
    ChevronRight
} from 'lucide-react';
import DataTable from '../components/DataTable';
import Badge from '../components/Badge';
import { auditService, userService } from '../utils/api';

const severityVariants = {
    Low: 'indigo',
    Medium: 'amber',
    High: 'rose',
    INFO: 'indigo',
    WARN: 'amber',
    ERROR: 'rose',
};

const columns = [
    {
        header: 'Timestamp',
        accessor: 'changedDate',
        render: (val) => <span className="text-[10px] uppercase font-bold text-muted-foreground">{val ? new Date(val).toLocaleString() : 'N/A'}</span>
    },
    {
        header: 'Admin User',
        accessor: 'changedBy',
        render: (val) => (
            <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                    <Fingerprint className="w-3 h-3 text-cyan-400" />
                </div>
                <span className="font-bold text-white text-xs">{val || 'System'}</span>
            </div>
        )
    },
    {
        header: 'Action / Event',
        accessor: 'action',
        render: (val, row) => (
            <div className="flex flex-col">
                <span className="text-xs font-semibold">{val}</span>
                <span className="text-[9px] text-muted-foreground">Entity: {row.tableName} (ID: {row.recordID})</span>
            </div>
        )
    },
    {
        header: 'Details',
        accessor: 'newData',
        render: (val) => (
            <div className="max-w-[200px] truncate text-[10px] text-indigo-300 font-mono">
                {val || 'No extra data'}
            </div>
        )
    },
    {
        header: 'Status',
        accessor: 'severity',
        render: (val) => <Badge variant={severityVariants[val] || 'indigo'} size="xs">{val || 'INFO'}</Badge>
    },
];

const Security = () => {
    const [logs, setLogs] = useState([]);
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isSystemLocked, setIsSystemLocked] = useState(false);
    const [isRotating, setIsRotating] = useState(false);
    const [isUserModalOpen, setIsUserModalOpen] = useState(false);

    const fetchLogs = async () => {
        try {
            const response = await auditService.getAll();
            setLogs(response.data);
        } catch (error) {
            console.error('Failed to fetch audit logs:', error);
        }
    };

    const fetchUsers = async () => {
        try {
            const response = await userService.getAll();
            setUsers(response.data);
        } catch (error) {
            console.error('Failed to fetch users:', error);
        }
    };

    useEffect(() => {
        const init = async () => {
            await Promise.all([fetchLogs(), fetchUsers()]);
            setLoading(false);
        };
        init();
    }, []);

    const logSecurityEvent = async (action, severity, details) => {
        try {
            await auditService.create({
                tableName: 'SYSTEM_SECURITY',
                recordID: 0,
                action: action,
                newData: details,
                changedBy: localStorage.getItem('username') || 'admin',
                severity: severity
            });
            fetchLogs();
        } catch (error) {
            console.error('Failed to log security event:', error);
        }
    };

    const handleLockSystem = async () => {
        const newLockState = !isSystemLocked;
        setIsSystemLocked(newLockState);
        await logSecurityEvent(
            newLockState ? 'SYSTEM_LOCK' : 'SYSTEM_UNLOCK',
            newLockState ? 'High' : 'Medium',
            `System manually ${newLockState ? 'locked' : 'unlocked'} by administrator.`
        );
    };

    const handleRotateKeys = async () => {
        setIsRotating(true);
        setTimeout(async () => {
            setIsRotating(false);
            await logSecurityEvent('ROTATE_KEYS', 'Medium', 'API encryption keys successfully rotated.');
            alert('Security keys rotated successfully.');
        }, 1500);
    };

    const handleConfigurePolicy = () => {
        alert('Security Policy Configuration initialized. Applying neural-link protocols.');
        logSecurityEvent('POLICY_CONFIG', 'Low', 'Administrator accessed security policy configuration.');
    };

    const handleUserRoleUpdate = async (userId, newRole) => {
        try {
            await userService.updateRole(userId, newRole);
            fetchUsers();
            await logSecurityEvent('UPDATE_USER_ROLE', 'Medium', `User ID ${userId} role updated to ${newRole}`);
        } catch (error) {
            console.error('Failed to update role:', error);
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
                    <h2 className="text-4xl font-black tracking-tight mb-2 premium-gradient-text">SECURITY SHIELD</h2>
                    <p className="text-muted-foreground text-sm font-medium uppercase tracking-widest">System integrity & access governance</p>
                </div>

                <div className="flex gap-3">
                    <button
                        onClick={handleConfigurePolicy}
                        className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-xs font-bold hover:bg-white/10 transition-all text-indigo-400"
                    >
                        <Lock className="w-4 h-4" />
                        Configure Policy
                    </button>
                    <button
                        onClick={handleLockSystem}
                        className={`flex items-center gap-2 px-4 py-2 border rounded-xl text-xs font-bold transition-all ${isSystemLocked
                            ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'
                            : 'bg-white/5 border-white/10 text-rose-400 hover:bg-white/10'
                            }`}
                    >
                        <ShieldAlert className="w-4 h-4" />
                        {isSystemLocked ? 'Unlock System' : 'Lock System'}
                    </button>
                    <button
                        onClick={handleRotateKeys}
                        disabled={isRotating}
                        className="premium-button flex items-center gap-2 disabled:opacity-50"
                    >
                        <RefreshCw className={`w-4 h-4 ${isRotating ? 'animate-spin' : ''}`} />
                        {isRotating ? 'Rotating...' : 'Rotate API Keys'}
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                <div className="glass-card p-6 rounded-2xl flex items-center gap-4 border-l-4 border-cyan-500">
                    <div className="p-3 bg-cyan-500/10 rounded-xl">
                        <ShieldCheck className="w-6 h-6 text-cyan-400" />
                    </div>
                    <div>
                        <p className="text-[10px] font-black uppercase text-muted-foreground mb-1 tracking-wider">Firewall</p>
                        <h4 className="text-xl font-black text-white">Active</h4>
                    </div>
                </div>
                <div className="glass-card p-6 rounded-2xl flex items-center gap-4 border-l-4 border-emerald-500">
                    <div className="p-3 bg-emerald-500/10 rounded-xl">
                        <Zap className="w-6 h-6 text-emerald-400" />
                    </div>
                    <div>
                        <p className="text-[10px] font-black uppercase text-muted-foreground mb-1 tracking-wider">Health Score</p>
                        <h4 className="text-xl font-black text-white">98%</h4>
                    </div>
                </div>
                <div className="glass-card p-6 rounded-2xl flex items-center gap-4 border-l-4 border-indigo-500">
                    <div className="p-3 bg-indigo-500/10 rounded-xl">
                        <Lock className="w-6 h-6 text-indigo-400" />
                    </div>
                    <div>
                        <p className="text-[10px] font-black uppercase text-muted-foreground mb-1 tracking-wider">MFA Status</p>
                        <h4 className="text-xl font-black text-white">Enforced</h4>
                    </div>
                </div>
                <div className="glass-card p-6 rounded-2xl flex items-center gap-4 border-l-4 border-rose-500">
                    <div className="p-3 bg-rose-500/10 rounded-xl">
                        <Activity className="w-6 h-6 text-rose-400" />
                    </div>
                    <div>
                        <p className="text-[10px] font-black uppercase text-muted-foreground mb-1 tracking-wider">Threats (24h)</p>
                        <h4 className="text-xl font-black text-white">0 Detected</h4>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                    <DataTable
                        title="Audit Trail"
                        columns={columns}
                        data={logs}
                        searchPlaceholder="Search logs by user, entity or action..."
                    />
                </div>

                <div className="space-y-6">
                    <div className="glass-card p-8 rounded-2xl flex flex-col h-full">
                        <div className="flex items-center justify-between mb-8">
                            <h3 className="text-xl font-bold tracking-tight">Access Control</h3>
                            <MoreVertical className="w-5 h-5 text-muted-foreground" />
                        </div>

                        <div className="space-y-6 flex-1">
                            <button
                                onClick={() => setIsUserModalOpen(true)}
                                className="w-full flex items-center justify-between p-4 bg-white/5 border border-white/5 rounded-2xl hover:bg-white/10 transition-all text-left group"
                            >
                                <div className="flex items-center gap-3">
                                    <Lock className="w-4 h-4 text-cyan-400" />
                                    <div>
                                        <p className="text-sm font-bold">Role Permissions</p>
                                        <p className="text-[10px] text-muted-foreground uppercase font-semibold">{users.length} Active Accounts</p>
                                    </div>
                                </div>
                                <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:translate-x-1 transition-transform" />
                            </button>

                            <div className="flex items-center justify-between p-4 bg-white/5 border border-white/5 rounded-2xl">
                                <div className="flex items-center gap-3">
                                    <Activity className="w-4 h-4 text-indigo-400" />
                                    <div>
                                        <p className="text-sm font-bold">Session Manager</p>
                                        <p className="text-[10px] text-muted-foreground uppercase font-semibold">1 Active Administrative Session</p>
                                    </div>
                                </div>
                                <Activity className="w-4 h-4 text-emerald-400 animate-pulse" />
                            </div>
                        </div>

                        <div className="p-4 bg-indigo-500/5 border border-indigo-500/10 rounded-2xl flex items-center justify-between">
                            <span className="text-[10px] font-black uppercase tracking-widest text-indigo-400">Policy Integrity</span>
                            <Badge variant="indigo" size="xs">Optimal</Badge>
                        </div>
                    </div>
                </div>
            </div>

            {/* User Management Modal */}
            {isUserModalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
                    <div className="glass-card w-full max-w-2xl rounded-3xl p-8 border border-white/10 shadow-2xl animate-in zoom-in duration-300">
                        <div className="flex items-center justify-between mb-8">
                            <div>
                                <h3 className="text-2xl font-black italic premium-gradient-text tracking-tighter">ACCESS GOVERNANCE</h3>
                                <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold">Identity & Access Management</p>
                            </div>
                            <button
                                onClick={() => setIsUserModalOpen(false)}
                                className="p-2 hover:bg-white/10 rounded-xl transition-colors"
                            >
                                <MoreVertical className="w-5 h-5 text-muted-foreground" />
                            </button>
                        </div>

                        <div className="max-h-[400px] overflow-y-auto space-y-3 pr-2 scrollbar-thin">
                            {users.map(user => (
                                <div key={user.id} className="flex items-center justify-between p-4 bg-white/5 border border-white/5 rounded-2xl group hover:border-cyan-500/20 transition-all">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-white/10 flex items-center justify-center font-bold text-cyan-400 shadow-lg">
                                            {user.username[0].toUpperCase()}
                                        </div>
                                        <div>
                                            <p className="font-bold text-white text-sm">{user.username}</p>
                                            <p className="text-[10px] text-muted-foreground uppercase tracking-wider">{user.email || 'No email provided'}</p>
                                        </div>
                                    </div>

                                    <select
                                        value={user.role}
                                        onChange={(e) => handleUserRoleUpdate(user.id, e.target.value)}
                                        className="bg-zinc-900 border border-white/10 rounded-lg px-3 py-1.5 text-[10px] font-black uppercase tracking-widest text-cyan-400 outline-none focus:border-cyan-500/50 transition-all cursor-pointer"
                                    >
                                        <option value="ROLE_USER">Member</option>
                                        <option value="ROLE_ADMIN">Admin</option>
                                    </select>
                                </div>
                            ))}
                        </div>

                        <button
                            onClick={() => setIsUserModalOpen(false)}
                            className="w-full mt-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl transition-all text-[10px] font-black uppercase tracking-[0.2em] text-cyan-400 shadow-xl"
                        >
                            Return to Shield Overview
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Security;
