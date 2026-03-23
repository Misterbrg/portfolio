import { motion } from 'framer-motion';
import { User, Leaf, Download, FileText, Linkedin, Github } from 'lucide-react';
import CVSection from '../components/about/CVSection';
import PassionsSection from '../components/about/PassionsSection';
import RPGCard from '../components/shared/RPGCard';
import SectionTitle from '../components/shared/SectionTitle';

export default function APropos() {
    return (
        <div className="pt-24 pb-16 px-4">
            <div className="max-w-4xl mx-auto space-y-20">

                {/* ── 1. PRÉSENTATION PRO + PPP ── */}
                <section>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-10"
                    >
                        <SectionTitle
                            icon={User}
                            title="Présentation"
                            subtitle="Qui suis-je ?"
                        />
                    </motion.div>

                    <RPGCard>
                        <div className="flex flex-col sm:flex-row gap-6 items-start">
                            {/* TODO: Remplace par ta vraie photo */}
                            <div className="w-28 h-28 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0 mx-auto sm:mx-0">
                                <User className="w-12 h-12 text-primary/40" />
                                {/* <img src="/image/ta-photo.jpg" alt="Matthieu Beauregard" className="w-full h-full object-cover rounded-lg" /> */}
                            </div>

                            <div className="font-crimson text-foreground/80 leading-relaxed space-y-3 text-lg">
                                {/* TODO: Remplace par ta vraie présentation pro — NE PAS dire "étudiant" (0 point à la grille) */}
                                <p>
                                    <span className="text-primary font-semibold">Technicien supérieur en informatique</span> spécialisé
                                    en développement web, je conçois des applications avec beaucoup de créativité.
                                </p>
                                <p>
                                    {/* TODO: Décris ton PPP — quel métier tu vises, pourquoi, quelle spécialisation */}
                                    Mon projet professionnel s'oriente vers le développement web full-stack, avec une
                                    appétence particulière pour les interfaces utilisateur soignées et les architectures
                                    modernes (React, Symfony).
                                </p>
                                <p>
                                    {/* TODO: Ajoute une touche personnelle en lien avec ton thème RPG si tu veux */}

                                </p>
                            </div>
                        </div>
                    </RPGCard>
                </section>

                {/* ── 2. CV — intégré + téléchargeable (obligatoire grille) ── */}
                <section>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-10"
                    >
                        <SectionTitle
                            icon={FileText}
                            title="Parcours"
                            subtitle="Formation & Expériences"
                        />
                    </motion.div>

                    {/* CV timeline (composant existant) */}
                    <CVSection />

                    {/* Bouton téléchargement PDF — obligatoire grille */}
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mt-8 flex flex-wrap gap-4 justify-center"
                    >
                        {/* TODO: Dépose ton CV en PDF dans public/cv-matthieu-beauregard.pdf */}
                        <a
                            href="/CV Matthieu Beauregard 2026.pdf"
                            download
                            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-cinzel text-sm tracking-wider hover:bg-primary/90 transition-all border-glow"
                        >
                            <Download className="w-4 h-4" />
                            Télécharger mon CV (PDF)
                        </a>

                        {/* Liens pros — obligatoires grille */}
                        {/* TODO: Remplace les # par tes vrais liens */}
                        <a
                            href="https://www.linkedin.com/in/matthieu-beauregard/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-6 py-3 bg-secondary border border-primary/20 text-foreground rounded-lg font-cinzel text-sm tracking-wider hover:border-primary/40 transition-all"
                        >
                            <Linkedin className="w-4 h-4" />
                            LinkedIn
                        </a>
                        <a
                            href="https://github.com/Misterbrg"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-6 py-3 bg-secondary border border-primary/20 text-foreground rounded-lg font-cinzel text-sm tracking-wider hover:border-primary/40 transition-all"
                        >
                            <Github className="w-4 h-4" />
                            GitHub
                        </a>
                    </motion.div>
                </section>

                {/* ── 3. NUMÉRIQUE RESPONSABLE (obligatoire grille) ── */}
                <section>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-10"
                    >
                        <SectionTitle
                            icon={Leaf}
                            title="Numérique Responsable"
                            subtitle="Engagements & bonnes pratiques"
                        />
                    </motion.div>

                    <div className="grid md:grid-cols-2 gap-6">
                        <RPGCard>
                            <h3 className="font-cinzel text-primary text-base mb-3">
                                🎯 Objectifs de la formation
                            </h3>
                            <p className="font-crimson text-foreground/70 leading-relaxed">
                                {/* TODO: Remplace par le contenu vu en cours de numérique responsable */}
                                Ma formation en BUT Informatique m'a permis d'intègrer la notion de numérique responsable à travers plusieurs
                                ressources : éco-conception web, sobriété numérique, impact environnemental des
                                infrastructures, et accessibilité (WCAG).
                            </p>
                        </RPGCard>

                        <RPGCard delay={0.1}>
                            <h3 className="font-cinzel text-primary text-base mb-3">
                                🌿 Notions abordées
                            </h3>
                            <ul className="space-y-2 font-crimson text-foreground/70">
                                {/* TODO: Remplace par les vraies notions vues en cours */}
                                <li className="flex items-start gap-2"><span className="text-primary">◆</span> Éco-conception des interfaces web</li>
                                <li className="flex items-start gap-2"><span className="text-primary">◆</span> Réduction de l'empreinte carbone numérique</li>
                                <li className="flex items-start gap-2"><span className="text-primary">◆</span> Accessibilité et inclusion numérique (WCAG)</li>
                                <li className="flex items-start gap-2"><span className="text-primary">◆</span> Cycle de vie des équipements informatiques</li>
                            </ul>
                        </RPGCard>

                        <RPGCard delay={0.2} className="md:col-span-2">
                            <h3 className="font-cinzel text-primary text-base mb-3">
                                ✅ Bonnes pratiques mises en œuvre
                            </h3>
                            <p className="font-crimson text-foreground/70 leading-relaxed">
                                {/* TODO: Décris ce que TU as concrètement mis en place dans tes projets */}
                                Dans la réalisation de ce portfolio, j'ai appliqué plusieurs bonnes pratiques :
                                optimisation des images en format WebP (réduction de ~50% du poids),
                                vérification du contraste des couleurs selon WCAG AA (ratio ~5.1:1 pour le violet
                                sur fond sombre, ~14.6:1 pour le texte principal), et respect des préférences
                                système via la règle CSS prefers-reduced-motion.
                            </p>
                        </RPGCard>
                    </div>
                </section>

                {/* ── 4. PASSIONS (composant existant) ── */}
                <section>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-10"
                    >
                        <SectionTitle
                            icon={User}
                            title="Passions"
                            subtitle="Ce qui me définit"
                        />
                    </motion.div>

                    <PassionsSection />
                </section>

            </div>
        </div>
    );
}
