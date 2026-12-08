import { Sword } from 'lucide-react';

export default function RPGFooter() {
    return (
        <footer className="border-t border-primary/10 py-8 px-4">
            <div className="max-w-6xl mx-auto flex flex-col items-center gap-3">
                <div className="rpg-divider w-48" />
                <div className="flex items-center gap-2 text-muted-foreground font-crimson text-sm">
                    <Sword className="w-3 h-3 text-primary/50" />
                    <span>Matthieu Beauregard — Portfolio 2026</span>
                    <Sword className="w-3 h-3 text-primary/50 rotate-180" />
                </div>
                <p className="text-muted-foreground/50 text-xs font-crimson">
                    Compléter avec passion
                </p>
            </div>
        </footer>
    );
}
