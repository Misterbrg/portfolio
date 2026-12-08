import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, Code, Layers, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge } from '../ui/badge.jsx';
import RPGCard from './RPGCard';
import StatBar from './StatBar';

export default function ProjectTemplate({
                                            title,
                                            subtitle,
                                            description,
                                            icon: Icon,
                                            technologies = [],
                                            features = [],
                                            skills = [],
                                            imageUrl,
                                            imageCaption,
                                            date,
                                            challenges,
                                            result,
                                            links = [],
                                        }) {
    return (
        <div className="pt-24 pb-16 px-4">
            <div className="max-w-4xl mx-auto">
                {/* Back Button */}
                <Link
                    to="/Home"
                    className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors font-crimson mb-8"
                >
                    <ArrowLeft className="w-4 h-4" />
                    Retour à l'aventure
                </Link>

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-12"
                >
                    <div className="flex items-center gap-3 mb-4">
                        {Icon && (
                            <div className="w-14 h-14 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
                                <Icon className="w-7 h-7 text-primary" />
                            </div>
                        )}
                        <div>
                            <h1 className="font-cinzel font-bold text-3xl sm:text-4xl text-foreground text-glow">
                                {title}
                            </h1>
                            {subtitle && (
                                <p className="font-crimson text-primary/80 text-lg mt-1">{subtitle}</p>
                            )}
                        </div>
                    </div>

                    {date && (
                        <div className="flex items-center gap-2 text-muted-foreground font-crimson text-sm mb-4">
                            <Calendar className="w-4 h-4" />
                            {date}
                        </div>
                    )}

                    <div className="flex flex-wrap gap-2 mb-6">
                        {technologies.map((tech) => (
                            <Badge
                                key={tech}
                                variant="outline"
                                className="border-primary/30 text-primary/80 font-crimson bg-primary/5"
                            >
                                <Code className="w-3 h-3 mr-1" />
                                {tech}
                            </Badge>
                        ))}
                    </div>

                    <div className="rpg-divider" />
                </motion.div>

                {/* Image */}
                {imageUrl && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2 }}
                        className="mb-12"
                    >
                        <div className="rounded-lg overflow-hidden border border-primary/20 border-glow">
                            <img src={imageUrl} alt={title} className="w-full h-64 sm:h-80 object-cover" />
                        </div>
                        {/* Légende sous l'image */}
                        {imageCaption && (
                            <p className="font-crimson text-sm text-muted-foreground text-center mt-3 italic">
                                {imageCaption}
                            </p>
                        )}
                    </motion.div>
                )}

                {/* Description */}
                <RPGCard className="mb-8">
                    <h3 className="font-cinzel text-lg text-primary mb-3 flex items-center gap-2">
                        <Layers className="w-5 h-5" />
                        Description de la quête
                    </h3>
                    <p className="font-crimson text-foreground/80 leading-relaxed text-lg">
                        {description}
                    </p>
                </RPGCard>

                {/* Features & Skills Grid */}
                <div className="grid md:grid-cols-2 gap-8 mb-8">
                    {/* Features */}
                    {features.length > 0 && (
                        <RPGCard delay={0.1}>
                            <h3 className="font-cinzel text-lg text-primary mb-4">Fonctionnalités</h3>
                            <ul className="space-y-3">
                                {features.map((feature, i) => (
                                    <li key={i} className="flex items-start gap-3 font-crimson text-foreground/80">
                                        <span className="text-primary mt-1 text-sm">◆</span>
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                        </RPGCard>
                    )}

                    {/* Skills */}
                    {skills.length > 0 && (
                        <RPGCard delay={0.2}>
                            <h3 className="font-cinzel text-lg text-primary mb-4">Compétences acquises</h3>
                            <div className="space-y-4">
                                {skills.map((skill) => (
                                    <StatBar
                                        key={skill.label}
                                        label={skill.label}
                                        value={skill.value}
                                        maxValue={skill.max || 100}
                                    />
                                ))}
                            </div>
                        </RPGCard>
                    )}
                </div>

                {/* Challenges */}
                {challenges && (
                    <RPGCard className="mb-8" delay={0.3}>
                        <h3 className="font-cinzel text-lg text-accent mb-3">⚔️ Défis rencontrés</h3>
                        <p className="font-crimson text-foreground/80 leading-relaxed">{challenges}</p>
                    </RPGCard>
                )}

                {/* Result */}
                {result && (
                    <RPGCard className="mb-8" delay={0.4}>
                        <h3 className="font-cinzel text-lg text-primary mb-3">🏆 Résultat</h3>
                        <p className="font-crimson text-foreground/80 leading-relaxed">{result}</p>
                    </RPGCard>
                )}

                {/* Links */}
                {links.length > 0 && (
                    <div className="flex flex-wrap gap-4 mt-8">
                        {links.map((link) => (
                            <a
                                key={link.url}
                                href={link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary/10 border border-primary/30 rounded-lg text-primary hover:bg-primary/20 transition-all font-crimson"
                            >
                                <ExternalLink className="w-4 h-4" />
                                {link.label}
                            </a>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
