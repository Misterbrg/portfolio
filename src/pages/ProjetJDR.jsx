import { Shield } from 'lucide-react';
import ProjectTemplate from '../components/shared/ProjectTemplate';

export default function ProjetJDR() {
    return (
        <ProjectTemplate
            // TODO: Remplace le titre par un titre accrocheur compréhensible par tous
            title="Fiche de Personnage JDR"
            // TODO: Sous-titre : ex "Projet personnel – Création d'une fiche interactive de jeu de rôle"
            subtitle="Projet [universitaire / personnel] – [Semestre X]"
            // TODO: Décris le contexte du projet (SAÉ, projet perso, problématique)
            description="Création d'une fiche de personnage interactive pour jeu de rôle (JDR) sous forme d'application web. L'objectif était de proposer une interface intuitive permettant de gérer les statistiques, compétences et inventaire d'un personnage. [Remplace par ta vraie description]"
            icon={Shield}
            // TODO: Remplace par la vraie date du projet
            date="Semestre [X] – [Mois Année]"
            // TODO: Liste tes vraies technologies utilisées
            technologies={['React', 'Tailwind CSS', 'Vite', 'LocalStorage']}
            // TODO: Liste les grandes fonctionnalités / étapes du projet
            features={[
                'Affichage dynamique des statistiques du personnage',
                'Système de points à répartir entre les attributs',
                'Gestion de l\'inventaire (ajout / suppression d\'objets)',
                'Sauvegarde locale via localStorage',
                // TODO: Ajoute tes vraies étapes ici
            ]}
            // TODO: Ajuste les compétences et leurs niveaux (value sur 100)
            skills={[
                { label: 'React – composants & state', value: 80 },
                { label: 'Tailwind CSS – mise en page', value: 75 },
                { label: 'UX Design – lisibilité de l\'interface', value: 65 },
                { label: 'Créativité & sens du détail', value: 85 },
                // TODO: Ajoute tes vraies compétences techniques + humaines ici
            ]}
            // TODO: Remplace par une vraie capture d'écran ou image du rendu
            imageUrl="/images/jdr-fiche-preview.png"
            // TODO: Décris les difficultés rencontrées et comment tu les as résolues (démarche réflexive obligatoire)
            challenges="La gestion de l'état React pour des données imbriquées (personnage → attributs → inventaire) a été complexe. J'ai dû refactoriser ma structure de composants après une première version difficile à maintenir. [Remplace par tes vraies difficultés]"
            // TODO: Décris le résultat final et ce que tu en retiens (conclusion réflexive)
            result="Ce projet m'a permis de progresser significativement sur React et de comprendre l'importance d'une bonne architecture de composants dès le départ. Il m'a aussi appris à concilier une contrainte technique avec un rendu visuel soigné. [Remplace par ta vraie conclusion]"
            // TODO: Remplace par le vrai lien vers ton projet finalisé
            links={[
                { label: 'Voir le projet en ligne', url: 'https://TON_LIEN_HEBERGEMENT.fr', icon: 'external' },
                { label: 'Code source sur GitHub', url: 'https://github.com/TON_PROFIL/jdr-fiche', icon: 'github' },
            ]}
        />
    );
}
