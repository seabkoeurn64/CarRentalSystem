import React, { useState, useEffect } from 'react';
import {
    CreditCard,
    Download,
    Filter,
    DollarSign,
    Clock,
    CheckCircle2,
    AlertCircle,
    MoreVertical,
    Banknote,
    Smartphone
} from 'lucide-react';
import DataTable from '../components/DataTable';
import Badge from '../components/Badge';
import { paymentService } from '../utils/api';

const methodIcons = {
    'CREDIT_CARD': <CreditCard className="w-4 h-4 text-cyan-400" />,
    'CASH': <Banknote className="w-4 h-4 text-emerald-400" />,
    'APP': <Smartphone className="w-4 h-4 text-indigo-400" />,
};

const columns = [
    {
        header: 'Transaction ID',
        accessor: 'payCode',
        render: (val) => <span className="font-mono font-bold text-cyan-400">TXN-{val}</span>
    },
    {
        header: 'Processed By',
        accessor: 'staff',
        render: (val) => (
            <div className="flex flex-col">
                <span className="font-semibold text-white">{val?.fullName || 'System'}</span>
                <span className="text-[10px] text-muted-foreground uppercase tracking-widest">{val?.position || 'AUTO'}</span>
            </div>
        )
    },
    {
        header: 'Order Ref',
        accessor: 'order',
        render: (val) => (
            <span className="text-xs font-mono text-indigo-300">#{val?.orID || 'N/A'}</span>
        )
    },
    {
        header: 'Amount',
        accessor: 'amount',
        render: (val) => <span className="font-mono font-bold text-white">${val?.toLocaleString()}</span>
    },
    {
        header: 'Date',
        accessor: 'payDate',
        render: (val) => <span className="text-[10px] uppercase font-bold text-muted-foreground">{new Date(val).toLocaleDateString()}</span>
    },
    {
        header: 'Method',
        accessor: 'paymentMethod',
        render: (val) => (
            <div className="flex items-center gap-2">
                {methodIcons[val] || methodIcons.CASH}
                <span className="text-[10px] font-bold uppercase tracking-wider">{val || 'CASH'}</span>
            </div>
        )
    },
];

const Payments = () => {
    const [payments, setPayments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [summary, setSummary] = useState({
        total: 0,
        pending: 0,
        refunds: 0
    });

    const fetchPayments = async () => {
        try {
            const response = await paymentService.getAll();
            const data = response.data;
            setPayments(data);

            // Simple aggregations
            const total = data.reduce((sum, p) => sum + (p.amount || 0), 0);
            setSummary({
                total,
                pending: total * 0.15, // Mocking some pending logic
                refunds: total * 0.05
            });
        } catch (error) {
            console.error('Failed to fetch payments:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPayments();
    }, []);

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
                    <h2 className="text-4xl font-black tracking-tight mb-2 premium-gradient-text">FINANCIALS</h2>
                    <p className="text-muted-foreground text-sm font-medium uppercase tracking-widest">Transaction history & revenue auditing</p>
                </div>

                <div className="flex gap-3">
                    <button className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-xs font-bold hover:bg-white/10 transition-all">
                        <Download className="w-4 h-4" />
                        Export CSV
                    </button>
                    <button className="premium-button flex items-center gap-2">
                        <Filter className="w-4 h-4" />
                        Filter Range
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="glass-card p-8 rounded-2xl relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
                        <DollarSign className="w-16 h-16 text-emerald-400" />
                    </div>
                    <p className="text-[10px] font-black uppercase text-muted-foreground mb-4 tracking-[0.2em] relative z-10">Total Collected</p>
                    <h3 className="text-4xl font-black text-white relative z-10 mb-2">${summary.total.toLocaleString()}</h3>
                    <div className="flex items-center gap-2 relative z-10">
                        <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">+15.2%</span>
                        <span className="text-[10px] color-muted-foreground">vs last month</span>
                    </div>
                </div>

                <div className="glass-card p-8 rounded-2xl relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
                        <Clock className="w-16 h-16 text-amber-400" />
                    </div>
                    <p className="text-[10px] font-black uppercase text-muted-foreground mb-4 tracking-[0.2em] relative z-10">Pending Clearance</p>
                    <h3 className="text-4xl font-black text-white relative z-10 mb-2">${summary.pending.toLocaleString()}</h3>
                    <p className="text-[10px] text-muted-foreground font-medium relative z-10 uppercase tracking-widest">Awaiting verification</p>
                </div>

                <div className="glass-card p-8 rounded-2xl relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
                        <AlertCircle className="w-16 h-16 text-rose-400" />
                    </div>
                    <p className="text-[10px] font-black uppercase text-muted-foreground mb-4 tracking-[0.2em] relative z-10">Total Refunds</p>
                    <h3 className="text-4xl font-black text-white relative z-10 mb-2">${summary.refunds.toLocaleString()}</h3>
                    <p className="text-[10px] text-muted-foreground font-medium relative z-10 uppercase tracking-widest">Loss management</p>
                </div>
            </div>

            <DataTable
                title="Transaction Ledger"
                columns={columns}
                data={payments}
                searchPlaceholder="Filter by TXN ID, staff or amount..."
            />
        </div>
    );
};

export default Payments;
