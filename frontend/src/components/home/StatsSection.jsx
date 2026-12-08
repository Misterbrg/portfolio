import { motion } from 'framer-motion';
import { Swords } from 'lucide-react';
import StatBar from '../shared/StatBar';
import RPGCard from '../shared/RPGCard';

const stats = [
    { label: 'HTML / CSS', value: 85 },
    { label: 'JavaScript', value: 70 },
    { label: 'PHP / Symfony', value: 65 },
    { label: 'C++', value: 60 },
    { label: 'SQL', value: 70 },
    { label: 'Créativité', value: 90 },
];

export default function StatsSection() {
    return (
        <section className="py-20 px-4">
            <div className="max-w-3xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-10"
                >
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 border border-primary/20 mb-4">
                        <Swords className="w-6 h-6 text-primary" />
                    </div>
                    <h2 className="font-cinzel font-bold text-2xl sm:text-3xl text-foreground text-glow mb-2">
                        Statistiques du Héros
                    </h2>
                    <div className="rpg-divider w-32 mx-auto mt-4" />
                </motion.div>

                <RPGCard>
                    <div className="space-y-5">
                        {stats.map((stat) => (
                            <StatBar key={stat.label} label={stat.label} value={stat.value} />
                        ))}
                    </div>
                </RPGCard>
            </div>
        </section>
    );
}
