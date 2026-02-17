import React, { useState, useEffect } from 'react';
import { Menu, X, Star, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', href: '#' },
        { name: 'Numerology', href: '#numerology' },
        { name: 'Horoscope', href: '#horoscope' },
        { name: 'Tarot', href: '#tarot' },
        { name: 'Shop', href: '#shop' },
    ];

    return (
        <nav
            className={`fixed w-full z-50 transition-all duration-300 ${scrolled
                    ? 'bg-mysta-dark/80 backdrop-blur-md border-b border-mysta-gold/20 py-4'
                    : 'bg-transparent py-6'
                }`}
        >
            <div className="container mx-auto px-4 md:px-8">
                <div className="flex justify-between items-center">
                    {/* Logo */}
                    <a href="#" className="flex items-center gap-2 group">
                        <div className="relative">
                            <Star className="w-8 h-8 text-mysta-gold fill-mysta-gold/20 group-hover:rotate-180 transition-transform duration-700" />
                            <Sparkles className="w-4 h-4 text-white absolute top-0 right-0 animate-pulse" />
                        </div>
                        <span className="text-2xl font-serif font-bold text-mysta-cream tracking-wider">
                            MYSTA
                        </span>
                    </a>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                className="text-mysta-cream/80 hover:text-mysta-gold font-sans text-sm uppercase tracking-widest transition-colors duration-300 relative group"
                            >
                                {link.name}
                                <span className="absolute -bottom-2 left-0 w-0 h-0.5 bg-mysta-gold transition-all duration-300 group-hover:w-full"></span>
                            </a>
                        ))}
                        <button className="px-6 py-2 border border-mysta-gold text-mysta-gold hover:bg-mysta-gold hover:text-mysta-dark transition-all duration-300 font-serif rounded-sm uppercase text-xs tracking-widest">
                            Get Reading
                        </button>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden text-mysta-gold"
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        {isOpen ? <X /> : <Menu />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="absolute top-full left-0 w-full bg-mysta-dark/95 backdrop-blur-xl border-b border-mysta-gold/20 md:hidden"
                    >
                        <div className="flex flex-col p-8 gap-6 text-center">
                            {navLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    onClick={() => setIsOpen(false)}
                                    className="text-mysta-cream text-lg font-serif tracking-wider hover:text-mysta-gold transition-colors"
                                >
                                    {link.name}
                                </a>
                            ))}
                            <button className="w-full py-3 bg-mysta-gold text-mysta-dark font-serif font-bold uppercase tracking-widest rounded-sm">
                                Get Reading
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
