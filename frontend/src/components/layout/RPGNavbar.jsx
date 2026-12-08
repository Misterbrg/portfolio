import { Link, useLocation } from 'react-router-dom';
import { useState } from 'react';
import { Menu, X, Sword, Shield, Scroll, User, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
    { path: '/Home', label: 'Accueil', icon: Sparkles },
    { path: '/ProjetASCII', label: 'ASCII Art', icon: Scroll },
    { path: '/ProjetJDR', label: 'Fiche JDR', icon: Shield },
    { path: '/APropos', label: 'À Propos', icon: User },
];

export default function RPGNavbar() {
    const [mobileOpen, setMobileOpen] = useState(false);
    const location = useLocation();

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-primary/20">
            <div className="max-w-6xl mx-auto px-4 sm:px-6">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link to="/Home" className="flex items-center gap-2 group">
                        <Sword className="w-5 h-5 text-primary transition-transform group-hover:rotate-12" />
                        <span className="font-cinzel font-bold text-primary text-lg tracking-wider text-glow">
              Mat Bo
            </span>
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center gap-1">
                        {navLinks.map((link) => {
                            const isActive = location.pathname === link.path;
                            const Icon = link.icon;
                            return (
                                <Link
                                    key={link.path}
                                    to={link.path}
                                    className={`relative flex items-center gap-2 px-4 py-2 rounded-md font-crimson text-sm tracking-wide transition-all duration-300 ${
                                        isActive
                                            ? 'text-primary text-glow'
                                            : 'text-foreground/60 hover:text-foreground hover:bg-secondary/50'
                                    }`}
                                >
                                    <Icon className="w-4 h-4" />
                                    {link.label}
                                    {isActive && (
                                        <motion.div
                                            layoutId="nav-underline"
                                            className="absolute bottom-0 left-2 right-2 h-0.5 bg-primary rounded-full"
                                        />
                                    )}
                                </Link>
                            );
                        })}
                    </div>

                    {/* Mobile Toggle */}
                    <button
                        onClick={() => setMobileOpen(!mobileOpen)}
                        className="md:hidden text-foreground/70 hover:text-primary transition-colors"
                    >
                        {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-background/95 backdrop-blur-md border-b border-primary/20 overflow-hidden"
                    >
                        <div className="px-4 py-4 space-y-1">
                            {navLinks.map((link) => {
                                const isActive = location.pathname === link.path;
                                const Icon = link.icon;
                                return (
                                    <Link
                                        key={link.path}
                                        to={link.path}
                                        onClick={() => setMobileOpen(false)}
                                        className={`flex items-center gap-3 px-4 py-3 rounded-lg font-crimson tracking-wide transition-all ${
                                            isActive
                                                ? 'text-primary bg-primary/10 text-glow'
                                                : 'text-foreground/60 hover:text-foreground hover:bg-secondary/30'
                                        }`}
                                    >
                                        <Icon className="w-5 h-5" />
                                        {link.label}
                                    </Link>
                                );
                            })}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
