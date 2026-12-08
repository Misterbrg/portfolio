import { motion } from 'framer-motion';

export default function SectionTitle({ title, subtitle, icon: Icon }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
        >
            {Icon && (
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 border border-primary/20 mb-4">
                    <Icon className="w-6 h-6 text-primary" />
                </div>
            )}
            <h2 className="font-cinzel font-bold text-2xl sm:text-3xl text-foreground text-glow mb-3">
                {title}
            </h2>
            {subtitle && (
                <p className="font-crimson text-muted-foreground text-lg max-w-xl mx-auto">
                    {subtitle}
                </p>
            )}
            <div className="rpg-divider w-32 mx-auto mt-4" />
        </motion.div>
    );
}
