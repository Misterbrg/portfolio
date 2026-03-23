import { motion } from 'framer-motion';
import { GraduationCap, Briefcase } from 'lucide-react';
import RPGCard from '../shared/RPGCard';

const education = [
    {
        period: '2024 — 2027 (en cours)',
        title: 'BUT Informatique Graphique',
        place: 'IUT Le Puy-en-Velay',
        description: 'Formation en développement web et informatique graphique.',
    },
    {
        period: '2020 — 2022',
        title: 'Niveau DUT Métiers du Multimédia & de l\'Internet',
        place: 'IUT Saint-Claude — Guadeloupe',
        description: 'Formation aux métiers du multimédia, du web et de la communication numérique.',
    },
    {
        period: '2018 — 2020',
        title: 'Baccalauréat STI2D',
        place: 'Lycée Raoul Georges Nicolo — Guadeloupe',
        description: 'Sciences & Technologies de l\'Industrie et du Développement Durable — Mention Assez Bien.',
    },
];

const experience = [
    {
        period: '2024 — Présent',
        title: 'Graphiste — BDE Ascii',
        place: 'IUT Le Puy-en-Velay',
        description: 'Participation aux réunions pour la création d\'événements (WEC, bal, journées portes ouvertes) ; création d\'affiches, de flyers et de concepts graphiques pour l\'association étudiante.',
    },
    {
        period: 'Avril — Juin 2023',
        title: 'Équipier Polyvalent',
        place: 'McDonald\'s — Pontault-Combault (77)',
        description: 'Responsable de livraison, service à la clientèle, préparation des commandes, entretien de la zone de travail.',
    },
    {
        period: 'Nov. — Déc. 2022',
        title: 'Opérateur de commande',
        place: 'Magic Rambo — Meaux (77)',
        description: 'Blanchisserie industrielle : tri, chargement et déchargement d\'articles textiles sur machines et équipements.',
    },
];

function TimelineItem({ item, index }) {
    return (
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="relative pl-6 pb-6 border-l border-primary/20 last:pb-0"
        >
            <div className="absolute left-0 top-1 w-2 h-2 rounded-full bg-primary -translate-x-[5px]" />
            <span className="font-crimson text-xs text-primary/70">{item.period}</span>
            <h4 className="font-cinzel text-sm font-semibold text-foreground mt-1">{item.title}</h4>
            <p className="font-crimson text-xs text-muted-foreground">{item.place}</p>
            <p className="font-crimson text-sm text-foreground/60 mt-1">{item.description}</p>
        </motion.div>
    );
}

export default function CVSection() {
    return (
        <div className="grid md:grid-cols-2 gap-8">
            <RPGCard>
                <div className="flex items-center gap-2 mb-6">
                    <GraduationCap className="w-5 h-5 text-primary" />
                    <h3 className="font-cinzel text-lg text-primary">Formation</h3>
                </div>
                <div>
                    {education.map((item, i) => (
                        <TimelineItem key={item.title} item={item} index={i} />
                    ))}
                </div>
            </RPGCard>

            <RPGCard delay={0.2}>
                <div className="flex items-center gap-2 mb-6">
                    <Briefcase className="w-5 h-5 text-primary" />
                    <h3 className="font-cinzel text-lg text-primary">Expériences</h3>
                </div>
                <div>
                    {experience.map((item, i) => (
                        <TimelineItem key={item.title} item={item} index={i} />
                    ))}
                </div>
            </RPGCard>
        </div>
    );
}
