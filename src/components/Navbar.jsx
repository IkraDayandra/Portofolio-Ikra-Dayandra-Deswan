import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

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
            for (let i = sections.length - 1; i >= 0; i--) {
                const el = document.getElementById(sections[i]);
                if (el && window.scrollY >= el.offsetTop - 120) {
                    setActive(sections[i]);
                    break;
                }
            }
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
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
                    ? 'bg-bg/80 backdrop-blur-md border-b border-line'
                    : 'bg-transparent border-b border-transparent'
                }`}
        >
            <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
                {/* Logo */}
                <a
                    href="#"
                    onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                    className="font-semibold text-lg text-fg tracking-tight transition-colors"
                >
                    Ikra<span className="text-accent">.</span>
                </a>

                {/* Desktop Links */}
                <ul className="hidden md:flex items-center gap-1">
                    {navLinks.map(({ href, label }) => {
                        const id = href.slice(1);
                        return (
                            <li key={href}>
                                <a
                                    href={href}
                                    onClick={(e) => handleNavClick(e, href)}
                                    className={`px-3 py-1.5 rounded-full text-sm transition-all duration-200 ${active === id
                                            ? 'text-fg bg-card'
                                            : 'text-muted hover:text-fg'
                                        }`}
                                >
                                    {label}
                                </a>
                            </li>
                        );
                    })}
                </ul>

                {/* Right: theme toggle + burger */}
                <div className="flex items-center gap-2">
                    <ThemeToggle dark={dark} onToggle={onToggle} />
                    <button
                        className="md:hidden p-2 rounded-lg border border-line text-muted hover:bg-card transition-colors cursor-pointer"
                        onClick={() => setMobileOpen((v) => !v)}
                        aria-label="Toggle navigation menu"
                        aria-expanded={mobileOpen}
                    >
                        {mobileOpen ? <X size={18} /> : <Menu size={18} />}
                    </button>
                </div>
            </nav>

            {/* Mobile Menu */}
            {mobileOpen && (
                <div className="md:hidden bg-bg border-b border-line px-4 pb-4">
                    <ul className="flex flex-col gap-1 pt-2">
                        {navLinks.map(({ href, label }) => (
                            <li key={href}>
                                <a
                                    href={href}
                                    onClick={(e) => handleNavClick(e, href)}
                                    className="block px-3 py-2 rounded-lg text-sm text-muted hover:bg-card hover:text-fg transition-colors"
                                >
                                    {label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </header>
    );
}
