import React from 'react';

const Badge = ({ children, variant = 'default', size = 'md', className = '' }) => {
    const variants = {
        default: 'bg-white/5 text-muted-foreground border-white/10',
        primary: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
        indigo: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
        rose: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
        emerald: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
        amber: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    };

    const sizes = {
        xs: 'px-1.5 py-0.5 text-[9px]',
        sm: 'px-2 py-0.5 text-[10px]',
        md: 'px-2.5 py-1 text-[11px]',
    };

    return (
        <span className={`
      inline-flex items-center justify-center font-black uppercase tracking-widest border rounded-full
      ${variants[variant]} 
      ${sizes[size]} 
      ${className}
    `}>
            {children}
        </span>
    );
};

export default Badge;
