import { contact } from '../data/portfolio';

const quickLinks = [
    { label: 'About', href: '#about' },
    { label: 'Experience', href: '#experience' },
    { label: 'Projects', href: '#projects' },
    { label: 'Skills', href: '#skills' },
    { label: 'Contact', href: '#contact' },
];

const socials = [
    { mark: '@', href: `mailto:${contact.email}`, label: 'Email' },
    { mark: 'in', href: contact.linkedin, label: 'LinkedIn' },
];

export default function Footer() {
    const year = new Date().getFullYear();

    const handleNavClick = (e, href) => {
        e.preventDefault();
        document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <footer className="overflow-hidden border-t border-line px-4 pt-14 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-8">
                    {/* Brand */}
                    <div>
                        <a
                            href="#"
                            onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                            className="font-semibold text-xl text-fg"
                        >
                            Ikra<span className="text-accent">.</span>
                        </a>
                        <p className="text-xs text-muted mt-2 leading-relaxed">
                            Technical Writer · Web Developer<br />Jakarta Selatan, Indonesia
                        </p>
                    </div>

                    {/* Quick links */}
                    <div>
                        <p className="font-mono text-xs uppercase tracking-widest text-muted mb-3">
                            Quick Links
                        </p>
                        <ul>
                            {quickLinks.map(({ label, href }) => (
                                <li key={href}>
                                    <a
                                        href={href}
                                        onClick={(e) => handleNavClick(e, href)}
                                        className="inline-flex min-h-10 min-w-10 items-center text-sm text-muted hover:text-fg transition-colors"
                                    >
                                        {label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Social */}
                    <div>
                        <p className="font-mono text-xs uppercase tracking-widest text-muted mb-3">
                            Connect
                        </p>
                        <div className="flex gap-2">
                            {socials.map(({ mark, href, label }) => (
                                <a
                                    key={label}
                                    href={href}
                                    aria-label={label}
                                    target={href.startsWith('http') ? '_blank' : undefined}
                                    rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                                    className="size-11 rounded-full border border-line flex items-center justify-center text-base font-semibold tracking-tight text-muted hover:text-fg hover:border-muted transition-all duration-200"
                                >
                                    {mark}
                                </a>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="border-t border-line pt-6 pb-4 flex items-center justify-center">
                    <p className="text-xs text-muted">
                        © {year} Ikra Dayandra Deswan. All rights reserved.
                    </p>
                </div>

                {/* Oversized wordmark, cropped by the bottom edge */}
                <svg viewBox="0 0 1000 370" className="mt-6 block w-full select-none" aria-hidden="true">
                    <text x="-42" y="398" className="fill-fg/10 text-[559px] font-bold tracking-[-0.05em]">
                        Ikra<tspan className="fill-accent">.</tspan>
                    </text>
                </svg>
            </div>
        </footer>
    );
}
