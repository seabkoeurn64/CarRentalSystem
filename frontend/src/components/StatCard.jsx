import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown } from 'lucide-react';

const StatCard = ({ title, value, change, icon: Icon, trend, color = 'cyan' }) => {
    const isUp = trend === 'up';

    const gradients = {
        cyan: 'from-cyan-500 to-blue-600',
        indigo: 'from-indigo-500 to-purple-600',
        rose: 'from-rose-500 to-orange-600',
        emerald: 'from-emerald-500 to-teal-600',
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card rounded-2xl p-6 relative overflow-hidden group"
        >
            <div className="flex items-start justify-between relative z-10">
                <div>
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-1">{title}</p>
                    <h3 className="text-3xl font-bold tracking-tight">{value}</h3>

                    <div className="flex items-center mt-3 gap-1.5">
                        <div className={`flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold ${isUp ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'
                            }`}>
                            {isUp ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingDown className="w-3 h-3 mr-1" />}
                            {change}
                        </div>
                        <span className="text-[10px] text-muted-foreground font-medium">vs last month</span>
                    </div>
                </div>

                <div className={`p-3 bg-gradient-to-br ${gradients[color]} rounded-xl shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-6 h-6 text-white" />
                </div>
            </div>

            {/* Decorative Background Elements */}
            <div className={`absolute -right-4 -bottom-4 w-24 h-24 bg-gradient-to-br ${gradients[color]} opacity-[0.03] rounded-full blur-2xl group-hover:opacity-[0.08] transition-opacity`}></div>
        </motion.div>
    );
};

export default StatCard;
