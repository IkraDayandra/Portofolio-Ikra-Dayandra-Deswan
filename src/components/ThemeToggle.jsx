import { Moon, Sun } from 'lucide-react';

export default function ThemeToggle({ dark, onToggle }) {
    return (
        <button
            onClick={onToggle}
            aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="p-2 rounded-lg border border-line bg-card
                 text-muted hover:text-fg
                 hover:border-muted
                 transition-all duration-200 cursor-pointer"
        >
            {dark ? <Sun size={18} /> : <Moon size={18} />}
        </button>
    );
}
