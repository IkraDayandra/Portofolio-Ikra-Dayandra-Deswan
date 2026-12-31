import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import ThemeToggle from './ThemeToggle';
import { Menu } from './Icons';

const navLinks = [
    { href: '#about', label: 'About' },
    { href: '#experience', label: 'Experience' },
    { href: '#projects', label: 'Projects' },
    { href: '#skills', label: 'Skills' },
    { href: '#education', label: 'Education' },
    { href: '#contact', label: 'Contact' },
];

export default function Navbar({ dark, onToggle }) {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [active, setActive] = useState('');

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);

            // Active section detection
            const sections = navLinks.map((l) => l.href.slice(1));
            let current = '';
            for (let i = sections.length - 1; i >= 0; i--) {
                const el = document.getElementById(sections[i]);
                if (el && window.scrollY >= el.offsetTop - 120) {
                    current = sections[i];
                    break;
                }
            }
            setActive(current);
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleNavClick = (e, href) => {
        e.preventDefault();
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
        setMobileOpen(false);
    };

    return (
        <motion.header layoutRoot className="fixed inset-x-0 top-3 z-50 px-3">
            <div
                className={`mx-auto max-w-6xl border bg-card transition-shadow duration-300 md:w-fit ${mobileOpen ? 'rounded-3xl' : 'rounded-full'} ${scrolled
                        ? 'border-stroke shadow-[0_10px_30px_-12px_rgba(0,0,0,0.35)]'
                        : 'border-line'
                    }`}
            >
                <nav className="flex h-14 items-center justify-between gap-6 pl-5 pr-2">
                    {/* Logo */}
                    <a
                        href="#"
                        onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                        className="flex h-10 items-center text-lg font-semibold tracking-tight text-fg"
                    >
                        Ikra<span className="text-accent">.</span>
                    </a>

                    {/* Desktop Links */}
                    <ul className="hidden items-center md:flex">
                        {navLinks.map(({ href, label }) => {
                            const isActive = active === href.slice(1);
                            return (
                                <li key={href}>
                                    <a
                                        href={href}
                                        onClick={(e) => handleNavClick(e, href)}
                                        aria-current={isActive ? 'location' : undefined}
                                        className={`relative flex h-10 items-center rounded-full px-3.5 text-sm transition-colors ${isActive ? 'text-on-accent' : 'text-muted hover:text-fg'}`}
                                    >
                                        {isActive && (
                                            <motion.span
                                                layoutId="nav-active"
                                                className="absolute inset-0 rounded-full bg-accent"
                                                transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                                            />
                                        )}
                                        <span className="relative">{label}</span>
                                    </a>
                                </li>
                            );
                        })}
                    </ul>

                    {/* Right: theme toggle + burger */}
                    <div className="flex items-center gap-2">
                        <ThemeToggle dark={dark} onToggle={onToggle} />
                        <button
                            className="grid size-10 cursor-pointer place-items-center rounded-full border border-line text-muted hover:text-fg md:hidden"
                            onClick={() => setMobileOpen((v) => !v)}
                            aria-label="Toggle navigation menu"
                            aria-expanded={mobileOpen}
                        >
                            <Menu open={mobileOpen} />
                        </button>
                    </div>
                </nav>

                {/* Mobile Menu */}
                {mobileOpen && (
                    <ul className="flex flex-col gap-1 border-t border-line p-2 md:hidden">
                        {navLinks.map(({ href, label }) => (
                            <li key={href}>
                                <a
                                    href={href}
                                    onClick={(e) => handleNavClick(e, href)}
                                    className="flex h-11 items-center rounded-2xl px-4 text-sm text-muted transition-colors hover:bg-tint hover:text-fg"
                                >
                                    {label}
                                </a>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </motion.header>
    );
}
