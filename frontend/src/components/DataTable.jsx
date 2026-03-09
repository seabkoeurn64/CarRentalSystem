import React, { useState } from 'react';
import {
    ChevronLeft,
    ChevronRight,
    Search,
    Filter,
    ArrowUpDown,
    Download,
    MoreHorizontal
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const DataTable = ({
    columns,
    data,
    title,
    actions,
    searchPlaceholder = "Search records...",
    onRowClick
}) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 8;

    const filteredData = data.filter(item =>
        Object.values(item).some(val =>
            String(val).toLowerCase().includes(searchTerm.toLowerCase())
        )
    );

    const totalPages = Math.ceil(filteredData.length / itemsPerPage);
    const currentData = filteredData.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    return (
        <div className="glass-card rounded-2xl overflow-hidden border border-white/10">
            {/* Table Header/Toolbar */}
            <div className="p-6 border-b border-white/10 bg-white/5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h3 className="text-xl font-bold tracking-tight">{title}</h3>
                    <p className="text-xs text-muted-foreground mt-1">Total {filteredData.length} records found</p>
                </div>

                <div className="flex items-center gap-3">
                    <div className="relative group">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-cyan-400 transition-colors" />
                        <input
                            type="text"
                            placeholder={searchPlaceholder}
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="bg-black/20 border border-white/10 rounded-xl py-2 pl-10 pr-4 text-xs focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500/50 transition-all w-64"
                        />
                    </div>

                    <button className="p-2 bg-white/5 border border-white/10 rounded-xl text-muted-foreground hover:text-white transition-all">
                        <Filter className="w-4 h-4" />
                    </button>

                    <button className="p-2 bg-white/5 border border-white/10 rounded-xl text-muted-foreground hover:text-white transition-all">
                        <Download className="w-4 h-4" />
                    </button>

                    {actions}
                </div>
            </div>

            {/* Table Body */}
            <div className="overflow-x-auto">
                <table className="w-full high-density-table border-collapse">
                    <thead>
                        <tr className="bg-white/[0.02]">
                            {columns.map((col, idx) => (
                                <th key={idx} className="text-left font-bold">
                                    <div className="flex items-center gap-1 cursor-pointer hover:text-white transition-colors">
                                        {col.header}
                                        <ArrowUpDown className="w-3 h-3 opacity-50" />
                                    </div>
                                </th>
                            ))}
                            <th className="w-10"></th>
                        </tr>
                    </thead>
                    <tbody>
                        <AnimatePresence mode="popLayout">
                            {currentData.map((row, rowIdx) => (
                                <motion.tr
                                    key={row.id || rowIdx}
                                    layout
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    onClick={() => onRowClick?.(row)}
                                    className="hover:bg-white/[0.04] transition-all cursor-pointer group"
                                >
                                    {columns.map((col, colIdx) => (
                                        <td key={colIdx} className="text-sm">
                                            {col.render ? col.render(row[col.accessor], row) : row[col.accessor]}
                                        </td>
                                    ))}
                                    <td className="text-right pr-4">
                                        <button className="p-1.5 opacity-0 group-hover:opacity-100 hover:bg-white/10 rounded-lg transition-all text-muted-foreground hover:text-white">
                                            <MoreHorizontal className="w-4 h-4" />
                                        </button>
                                    </td>
                                </motion.tr>
                            ))}
                        </AnimatePresence>
                    </tbody>
                </table>
            </div>

            {/* Pagination */}
            <div className="p-4 border-t border-white/10 bg-white/5 flex items-center justify-between">
                <p className="text-xs text-muted-foreground">
                    Showing <span className="text-white font-medium">{(currentPage - 1) * itemsPerPage + 1}</span> to <span className="text-white font-medium">{Math.min(currentPage * itemsPerPage, filteredData.length)}</span> of <span className="text-white font-medium">{filteredData.length}</span> results
                </p>

                <div className="flex items-center gap-2">
                    <button
                        disabled={currentPage === 1}
                        onClick={() => setCurrentPage(prev => prev - 1)}
                        className="p-1.5 bg-white/5 border border-white/10 rounded-lg text-muted-foreground hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                    >
                        <ChevronLeft className="w-4 h-4" />
                    </button>

                    <div className="flex items-center gap-1">
                        {[...Array(totalPages)].map((_, i) => (
                            <button
                                key={i}
                                onClick={() => setCurrentPage(i + 1)}
                                className={`w-8 h-8 rounded-lg text-xs font-bold transition-all ${currentPage === i + 1
                                        ? 'bg-cyan-500 text-white shadow-lg shadow-cyan-500/20'
                                        : 'bg-white/5 text-muted-foreground hover:text-white hover:bg-white/10'
                                    }`}
                            >
                                {i + 1}
                            </button>
                        ))}
                    </div>

                    <button
                        disabled={currentPage === totalPages}
                        onClick={() => setCurrentPage(prev => prev + 1)}
                        className="p-1.5 bg-white/5 border border-white/10 rounded-lg text-muted-foreground hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                    >
                        <ChevronRight className="w-4 h-4" />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default DataTable;
