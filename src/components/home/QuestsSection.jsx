import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Terminal, Shield, ArrowRight } from 'lucide-react';
import SectionTitle from '../shared/SectionTitle';
import { Scroll } from 'lucide-react';

const quests = [
    {
        title: 'D\'une image à l\'oeuvre d\'art ASCII',
        description: "Création d'une application qui transforme du texte et des images en œuvres d'art ASCII.",
        icon: Terminal,
        path: '/ProjetASCII',
        tags: ['C++','Art'],
        difficulty: '★★★☆☆',
    },
    {
        title: 'Fiche Personnage JDR',
        description: "Conception d'un générateur de fiches personnages modulables pour jeux de rôle.",
        icon: Shield,
        path: '/ProjetJDR',
        tags: ['Web', 'JavaScript', 'UI/UX'],
        difficulty: '★★★★☆',
    },
];

export default function QuestsSection() {
    return (
        <section className="py-20 px-4">
            <div className="max-w-5xl mx-auto">
                <SectionTitle
                    title="Quêtes Accomplies"
                    subtitle="Mes aventures dans le monde du développement"
                    icon={Scroll}
                />

                <div className="grid md:grid-cols-2 gap-6">
                    {quests.map((quest, index) => {
                        const Icon = quest.icon;
                        return (
                            <motion.div
                                key={quest.title}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.15 }}
                            >
                                <Link
                                    to={quest.path}
                                    className="group block bg-card/50 border border-primary/10 rounded-xl p-6 hover:border-primary/30 hover:bg-card/80 transition-all duration-500 border-glow h-full"
                                >
                                    <div className="flex items-start justify-between mb-4">
                                        <div className="w-12 h-12 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                                            <Icon className="w-6 h-6 text-primary" />
                                        </div>
                                        <span className="text-primary/50 font-crimson text-sm">{quest.difficulty}</span>
                                    </div>

                                    <h3 className="font-cinzel font-bold text-lg text-foreground mb-2 group-hover:text-primary transition-colors">
                                        {quest.title}
                                    </h3>

                                    <p className="font-crimson text-foreground/60 mb-4 leading-relaxed">
                                        {quest.description}
                                    </p>

                                    <div className="flex items-center justify-between">
                                        <div className="flex gap-2">
                                            {quest.tags.map((tag) => (
                                                <span
                                                    key={tag}
                                                    className="text-xs font-crimson px-2 py-0.5 rounded-full bg-secondary text-muted-foreground border border-border"
                                                >
                          {tag}
                        </span>
                                            ))}
                                        </div>
                                        <ArrowRight className="w-4 h-4 text-primary/40 group-hover:text-primary group-hover:translate-x-1 transition-all" />
                                    </div>
                                </Link>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
