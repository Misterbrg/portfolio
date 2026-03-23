import { motion } from 'framer-motion';
import { ChevronDown, Sparkles, Globe, Code } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function HeroSection() {
    return (
        <section className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden">
            {/* Floating particles */}
            <div className="absolute inset-0 pointer-events-none">
                {[...Array(6)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute w-1 h-1 bg-primary/30 rounded-full"
                        style={{
                            left: `${15 + i * 15}%`,
                            top: `${20 + (i % 3) * 25}%`,
                        }}
                        animate={{ y: [-20, 20, -20], opacity: [0.2, 0.6, 0.2] }}
                        transition={{ duration: 3 + i * 0.5, repeat: Infinity, ease: 'easeInOut' }}
                    />
                ))}
            </div>

            <div className="max-w-3xl mx-auto text-center relative z-10">

                {/* ── PHOTO HEXAGONALE ── */}
                {/* ── PHOTO HEXAGONALE ── */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.1, duration: 0.6 }}
                    className="flex justify-center mb-8"
                >
                    <div className="relative" style={{ width: 'fit-content' }}>
                        {/* Halo */}
                        <div style={{
                            position: 'absolute', inset: -6,
                            clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
                            background: 'hsl(271 76% 65% / 0.15)',
                        }} />
                        {/* Bordure */}
                        <div style={{
                            position: 'absolute', inset: -3,
                            clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
                            background: 'hsl(271 76% 65% / 0.6)',
                        }} />
                        {/* Image */}
                        <img
                            src="/images/photo-profil.jpg"
                            alt="Matthieu Beauregard"
                            style={{
                                display: 'block',
                                maxWidth: '200px',
                                width: '100%',
                                clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
                                position: 'relative',
                            }}
                        />
                    </div>
                </motion.div>

                {/* Class Badge */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 mb-8"
                >
                    <Sparkles className="w-3.5 h-3.5 text-primary" />
                    <span className="font-crimson text-primary/90 text-sm tracking-wide">
                        Développeur Web — Niveau BUT Informatique
                    </span>
                </motion.div>

                {/* Name */}
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.8 }}
                    className="font-cinzel font-black text-5xl sm:text-7xl md:text-8xl text-foreground mb-4 text-glow tracking-wide"
                >
                    Matthieu Beauregard
                </motion.h1>

                {/* Title */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="font-medieval text-xl sm:text-2xl text-primary/80 mb-6"
                >
                    Créateur de Sites Web
                </motion.p>

                {/* Description */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 }}
                    className="font-crimson text-lg text-foreground/60 max-w-lg mx-auto mb-10 leading-relaxed"
                >
                    Futur développeur web, je forge des expériences numériques uniques à travers chaque projet. Bienvenue dans mon monde.
                </motion.p>

                {/* CTA Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1 }}
                    className="flex flex-wrap justify-center gap-4"
                >
                    <Link
                        to="/ProjetASCII"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-cinzel text-sm tracking-wider hover:bg-primary/90 transition-all border-glow"
                    >
                        <Code className="w-4 h-4" />
                        Voir mes quêtes
                    </Link>
                    <Link
                        to="/APropos"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-secondary border border-primary/20 text-foreground rounded-lg font-cinzel text-sm tracking-wider hover:bg-secondary/80 hover:border-primary/40 transition-all"
                    >
                        <Globe className="w-4 h-4" />
                        En savoir plus
                    </Link>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2"
            >
                <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity }}>
                    <ChevronDown className="w-5 h-5 text-primary/40" />
                </motion.div>
            </motion.div>
        </section>
    );
}
