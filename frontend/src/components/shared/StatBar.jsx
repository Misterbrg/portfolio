import { motion } from 'framer-motion';

export default function StatBar({ label, value, maxValue = 100, color = 'bg-primary' }) {
    const percentage = (value / maxValue) * 100;

    return (
        <div className="space-y-1">
            <div className="flex justify-between items-center font-crimson text-sm">
                <span className="text-foreground/80">{label}</span>
                <span className="text-primary font-semibold">{value}/{maxValue}</span>
            </div>
            <div className="h-2 bg-secondary rounded-full overflow-hidden">
                <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${percentage}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                    className={`h-full ${color} rounded-full`}
                />
            </div>
        </div>
    );
}
