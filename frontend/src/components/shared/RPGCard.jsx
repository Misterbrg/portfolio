import { motion } from 'framer-motion';

export default function RPGCard({ children, className = '', delay = 0 }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay }}
            className={`bg-card/60 backdrop-blur-sm border border-primary/15 rounded-lg p-6 border-glow hover:border-primary/30 transition-all duration-500 ${className}`}
        >
            {children}
        </motion.div>
    );
}
