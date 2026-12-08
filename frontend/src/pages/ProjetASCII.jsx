import { Terminal } from 'lucide-react';
import ProjectTemplate from '../components/shared/ProjectTemplate';

export default function ProjetASCII() {
    return (
        <ProjectTemplate
            // TODO: le titre par un titre accrocheur compréhensible par tous
            title="D'une image à l'oeuvre d'art ASCII"
            // TODO: Sous-titre : ex "SAÉ S1 – Traitement de l'image en mode texte"
            subtitle="SAÉ – Semestre 1 BUT Informatique"
            // TODO: Description du contexte du projet (cadre universitaire, sujet donné, problématique)
            description="Dans le cadre d'une SAÉ de première année de BUT Informatique, j'ai développé un programme permettant de convertir des images en art ASCII. L'objectif était de manipuler des fichiers, de travailler sur le traitement de données et de produire un rendu visuel original en mode texte. [Remplace par ta vraie description]"
            icon={Terminal}
            // TODO: Remplace par la vraie date du projet
            date="Semestre 1 – novembre 2024"
            // TODO: Liste tes vraies technologies utilisées
            technologies={['C++']}
            // TODO: Liste les grandes fonctionnalités / étapes du projet
            features={[
                'Chargement et redimensionnement de l\'image source',
                'Conversion des pixels en niveaux de gris',
                'Mappage des valeurs de gris vers des caractères ASCII',
                'Export du résultat en fichier .txt',
                // TODO: Ajoute tes vraies étapes ici
            ]}
            // TODO: Ajuste les compétences et leurs niveaux (value sur 100)
            skills={[
                { label: 'C++ – manipulation de fichiers', value: 80 },
                { label: 'Traitement d\'image (PIL)', value: 70 },
                { label: 'Algorithmie & logique', value: 75 },
                { label: 'Gestion de projet (autonomie)', value: 65 },
                // TODO: Ajoute tes vraies compétences techniques + humaines ici
            ]}
            // TODO: Remplace par une vraie capture d'écran ou image du rendu
            imageUrl="/images/Image_Process_Black_RWBY.webp"
            imageCaption="Image PNG convertie en nuances de gris, puis transformée en ASCII art par l'algorithme"
            // TODO: Décris les difficultés rencontrées et comment tu les as résolues (démarche réflexive obligatoire)
            challenges="La principale difficulté a été de calibrer le mappage des caractères ASCII pour obtenir un rendu lisible quelle que soit l'image source. Après plusieurs tests, j'ai compris l'importance du ratio hauteur/largeur des caractères dans un terminal."
            result="Ce projet m'a permis de consolider mes bases en C++ tout en découvrant le traitement d'image. Cependant j'ai réussi à vectorialisé les dimensions pour que l'image ne se déforme pas."
            // TODO: Vrai lien vers ton projet finalisé (GitHub, hébergement, etc.)
            links={[
                { label: 'Quête source sur GitHub non disponible', url: '', icon: 'github' },
            ]}
        />
    );
}
