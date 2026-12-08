import { Gamepad2, BookOpen, Music, Monitor, Palette, Mountain, PenTool, Instagram, Youtube, Gamepad, Dice5} from 'lucide-react';
import RPGCard from '../shared/RPGCard';

const passions = [
    {
        icon: Gamepad2,
        title: 'Dactylographe en jeu de rytme',
        description: 'Mon jeu vidéo préférer ce nomme OSU🎶 c\'est un jeu de rytme que j\'affectionne depuis plusieur année, il m\'a permis d\'avoir de la persévérence et de la concentration dans tout ce que je fais.',
        link: { label: 'Voir mon Profil Osu', url: 'https://osu.ppy.sh/users/10859393', icon: Gamepad2 }
    },
    {
        icon: Music,
        title: 'Musique',
        description: "J'aime beaucoup la musique et je joue de la guitare, petite fierté si j'arrive à jouer 'I burn de jeff Williams'",
        link: { label: 'Le titre sur youbube', url: 'https://music.youtube.com/watch?v=-ja_OM2KogA&si=WiIq5l6gH8u7Qf9E', icon: Youtube },
    },

    {
        icon: PenTool,
        title: 'Dessin & Illustration',
        description: "Passionné de dessin numérique et traditionnel, mon objectif est de pouvoir dessiner tout les styles possibles.",
        // TODO: Remplace par ton vrai lien Instagram
        link: { label: 'Voir mon Instagram', url: 'https://www.instagram.com/amat_misterbrg?igsh=MXA1MTVka2Z5OGtvcQ==', icon: Instagram },
    },
    {
        icon: BookOpen,
        title: 'Amateur d\'animation',
        description: "Je regarde beaucoup d'animé de tout genre, c'est aussi une grande source d'inspiration pour ma passion du dessin .",
        link: null,
    },
    {
        icon: Dice5,
        title: 'Jeux de Rôle',
        description: 'Passionné de JDR sur table et jeux vidéo RPG. Actuellement sur Un JDR One piece pour les connaisseurs 😌.',
        link: null,
    },
];

export default function PassionsSection() {
    return (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {passions.map((passion, index) => {
                const Icon = passion.icon;
                return (
                    <RPGCard key={passion.title} delay={index * 0.08} className="text-center flex flex-col items-center">
                        <div className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 mb-3">
                            <Icon className="w-5 h-5 text-primary" />
                        </div>
                        <h4 className="font-cinzel text-sm font-semibold text-foreground mb-2">{passion.title}</h4>
                        <p className="font-crimson text-sm text-foreground/60 leading-relaxed flex-1">{passion.description}</p>

                        {/* Lien optionnel — s'affiche uniquement si défini */}
                        {passion.link && (
                            <a
                                href={passion.link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-4 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-crimson hover:bg-primary/20 transition-all"
                            >
                                {passion.link.icon && <passion.link.icon className="w-3.5 h-3.5" />}
                                {passion.link.label}
                            </a>
                        )}
                    </RPGCard>
                );
            })}
        </div>
    );
}
