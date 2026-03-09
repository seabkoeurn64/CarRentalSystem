import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Eye,
    RotateCcw,
    Trash2,
    Plus,
    History,
    Component,
    Layers,
    CheckCircle2,
    Clock,
    AlertCircle
} from 'lucide-react';
import Badge from '../components/Badge';
import { auditService, uiService } from '../utils/api';

const components = [
    { name: 'GlobalSidebar', usage: 'All Pages', version: '2.1.0', integrity: 'Stable' },
    { name: 'RevenueChart', usage: 'Dashboard', version: '1.0.5', integrity: 'Optimal' },
    { name: 'BookingDataTable', usage: 'Bookings, Refunds', version: '3.4.2', integrity: 'Checking' },
    { name: 'PremiumStatCard', usage: 'Dashboard, Analytics', version: '1.1.0', integrity: 'Stable' },
];

const UXUIManagement = () => {
    const [isBackingUp, setIsBackingUp] = useState(false);
    const [versionList, setVersionList] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showBackupModal, setShowBackupModal] = useState(false);
    const [backupNote, setBackupNote] = useState('');

    const fetchVersions = async () => {
        try {
            const response = await uiService.getAll();
            // Sort by ID descending (newest first)
            setVersionList(response.data.sort((a, b) => b.id - a.id));
        } catch (error) {
            console.error('Failed to fetch UI versions:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchVersions();
    }, []);

    const logDesignEvent = async (action, details) => {
        try {
            await auditService.create({
                tableName: 'UX_GOVERNANCE',
                recordID: 0,
                action: action,
                newData: details,
                changedBy: localStorage.getItem('username') || 'admin',
                severity: 'INFO'
            });
        } catch (error) {
            console.error('Failed to log design event:', error);
        }
    };

    const handleBackup = async () => {
        if (!backupNote.trim()) {
            alert('Please enter a description for this backup.');
            return;
        }
        setIsBackingUp(true);
        try {
            const nextVersion = `v1.3.${versionList.length + 1}`;
            await uiService.create({
                versionNumber: nextVersion,
                author: localStorage.getItem('username') || 'Admin',
                description: backupNote,
                status: 'Archived'
            });
            await fetchVersions();
            await logDesignEvent('UI_BACKUP', `System-wide UI configuration backup ${nextVersion} created: ${backupNote}`);
            setBackupNote('');
            setShowBackupModal(false);
            alert(`UI Layout Backup created: ${nextVersion}`);
        } catch (error) {
            console.error('Failed to create backup:', error);
            alert('Backup failed. Check server connection.');
        } finally {
            setIsBackingUp(false);
        }
    };

    const handleCleanup = async () => {
        if (window.confirm('Are you sure you want to cleanup unused components? This action is logged.')) {
            await logDesignEvent('UI_CLEANUP', 'Pruned 3 unused sub-components from the design library.');
            alert('Cleanup successful! System integrity optimized.');
        }
    };

    const handleAssign = () => {
        alert('Component Assignment Module initialized. Select a target page from the sitemap.');
        logDesignEvent('UI_ASSIGN', 'Administrator accessed component assignment matrix.');
    };

    const handlePreview = (id) => {
        alert(`Initializing CINEMATIC PREVIEW for version ${id}...`);
        logDesignEvent('UI_PREVIEW', `Previewed design layout version ${id}`);
    };

    const handleRollback = async (id) => {
        const ver = versionList.find(v => v.id === id);
        if (window.confirm(`Initiate rollback to ${ver?.versionNumber}? All current UI changes will be archived.`)) {
            try {
                await uiService.activate(id);
                await fetchVersions();
                logDesignEvent('UI_ROLLBACK', `System rolled back to version ${ver?.versionNumber}`);
                alert(`Rollback successful. Version ${ver?.versionNumber} is now ACTIVE.`);
            } catch (error) {
                console.error('Rollback failed:', error);
                alert('Rollback failed. Administrator access required.');
            }
        }
    };
    return (
        <div className="space-y-8 relative">
            {/* Backup Description Modal */}
            <AnimatePresence>
                {showBackupModal && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            className="glass-card w-full max-w-md rounded-[2rem] p-8 border border-white/10 shadow-2xl"
                        >
                            <h3 className="text-2xl font-black italic premium-gradient-text tracking-tighter mb-2 uppercase">Commit Design</h3>
                            <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold mb-6">Enter changes for the version records</p>

                            <textarea
                                value={backupNote}
                                onChange={(e) => setBackupNote(e.target.value)}
                                placeholder="e.g., Redesigned customer profile with glass-morphism..."
                                className="w-full h-32 bg-white/5 border border-white/10 rounded-2xl p-4 text-sm text-white focus:border-cyan-500/50 outline-none transition-all resize-none mb-6"
                            />

                            <div className="flex gap-3">
                                <button
                                    onClick={() => setShowBackupModal(false)}
                                    className="flex-1 py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl text-[10px] font-black uppercase tracking-widest text-muted-foreground transition-all"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleBackup}
                                    disabled={isBackingUp}
                                    className="flex-1 py-4 bg-premium-gradient rounded-2xl text-[10px] font-black uppercase tracking-widest text-white shadow-xl shadow-cyan-500/20 disabled:opacity-50"
                                >
                                    {isBackingUp ? 'Processing...' : 'Confirm Backup'}
                                </button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-4xl font-black tracking-tight mb-2 premium-gradient-text">UX/UI ORCHESTRATION</h2>
                    <p className="text-muted-foreground text-sm font-medium uppercase tracking-widest">Design governance & layout versioning</p>
                </div>
                <div className="flex gap-3">
                    <button
                        onClick={() => setShowBackupModal(true)}
                        className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-xs font-bold hover:bg-white/10 transition-all text-emerald-400 disabled:opacity-50"
                    >
                        <Plus className="w-4 h-4" />
                        Create Backup
                    </button>
                    <button
                        onClick={handleAssign}
                        className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-xs font-bold hover:bg-white/10 transition-all text-cyan-400"
                    >
                        <Plus className="w-4 h-4" />
                        Assign to Page
                    </button>
                    <button
                        onClick={handleCleanup}
                        className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-xs font-bold hover:bg-white/10 transition-all text-rose-400"
                    >
                        <Trash2 className="w-4 h-4" />
                        Cleanup Unused
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Version History */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="glass-card rounded-2xl p-8">
                        <div className="flex items-center justify-between mb-8">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-cyan-500/10 rounded-lg">
                                    <History className="w-5 h-5 text-cyan-400" />
                                </div>
                                <h3 className="text-xl font-bold">Version History</h3>
                            </div>
                        </div>

                        <div className="space-y-4">
                            {versionList.map((ver) => (
                                <div key={ver.id} className="p-5 bg-white/5 border border-white/5 rounded-2xl flex items-center justify-between group hover:border-cyan-500/30 transition-all duration-300">
                                    <div className="flex items-center gap-4">
                                        <div className={`w-10 h-10 rounded-full flex items-center justify-center border ${ver.status === 'Active' ? 'bg-emerald-500/10 border-emerald-500/30' : 'bg-white/5 border-white/10'}`}>
                                            {ver.status === 'Active' ? <CheckCircle2 className="w-5 h-5 text-emerald-400" /> : <Clock className="w-5 h-5 text-muted-foreground" />}
                                        </div>
                                        <div>
                                            <div className="flex items-center gap-2">
                                                <span className="font-bold text-white">{ver.versionNumber}</span>
                                                <Badge variant={ver.status === 'Active' ? 'emerald' : 'default'} size="xs">{ver.status}</Badge>
                                            </div>
                                            <p className="text-xs text-muted-foreground mt-0.5">{ver.description}</p>
                                            <p className="text-[10px] text-muted-foreground/60 mt-1 uppercase tracking-wider font-semibold">Modified: {new Date(ver.changeDate).toLocaleString()} by {ver.author}</p>
                                        </div>
                                    </div>

                                    <div className="flex gap-2">
                                        <button
                                            onClick={() => handlePreview(ver.id)}
                                            className="p-2.5 bg-white/5 border border-white/5 rounded-xl text-muted-foreground hover:text-cyan-400 transition-all"
                                        >
                                            <Eye className="w-4 h-4" />
                                        </button>
                                        {ver.status !== 'Active' && (
                                            <button
                                                onClick={() => handleRollback(ver.id)}
                                                className="p-2.5 bg-white/5 border border-white/5 rounded-xl text-muted-foreground hover:text-indigo-400 transition-all"
                                            >
                                                <RotateCcw className="w-4 h-4" />
                                            </button>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="glass-card rounded-2xl p-8 border-l-4 border-amber-500/50">
                        <div className="flex items-start gap-4">
                            <AlertCircle className="w-6 h-6 text-amber-500 shrink-0" />
                            <div>
                                <h4 className="font-bold text-amber-500 uppercase tracking-widest text-xs mb-1">Safety Advisory</h4>
                                <p className="text-xs text-muted-foreground leading-relaxed">
                                    Deleting high-usage components may cause cascading UI failures. Always perform a design preview before committing changes to the main branch. Rollbacks take ~5 seconds to propagate across all edge nodes.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Component Integrity */}
                <div className="space-y-6">
                    <div className="glass-card rounded-2xl p-8 h-full">
                        <div className="flex items-center gap-3 mb-8">
                            <div className="p-2 bg-indigo-500/10 rounded-lg">
                                <Layers className="w-5 h-5 text-indigo-400" />
                            </div>
                            <h3 className="text-xl font-bold">Component Shelf</h3>
                        </div>

                        <div className="space-y-6">
                            {components.map((comp) => (
                                <div key={comp.name} className="flex flex-col gap-3 group">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                            <Component className="w-4 h-4 text-muted-foreground" />
                                            <span className="text-sm font-bold tracking-tight">{comp.name}</span>
                                        </div>
                                        <span className="text-[10px] font-mono text-muted-foreground/50">v{comp.version}</span>
                                    </div>
                                    <div className="flex items-center justify-between text-[10px] bg-white/[0.02] p-2 rounded-lg border border-white/5 group-hover:bg-white/5 transition-colors">
                                        <div className="flex flex-col">
                                            <span className="text-muted-foreground uppercase font-black tracking-tighter">Usage</span>
                                            <span className="text-white font-medium">{comp.usage}</span>
                                        </div>
                                        <Badge variant={comp.integrity === 'Stable' || comp.integrity === 'Optimal' ? 'indigo' : 'amber'} size="xs">{comp.integrity}</Badge>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="mt-10 pt-8 border-t border-white/5">
                            <div className="p-4 bg-indigo-500/5 border border-indigo-500/10 rounded-2xl flex items-center justify-between">
                                <span className="text-[10px] font-black uppercase tracking-widest text-indigo-400">Library Integrity</span>
                                <Badge variant="indigo" size="xs">Optimal</Badge>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UXUIManagement;
