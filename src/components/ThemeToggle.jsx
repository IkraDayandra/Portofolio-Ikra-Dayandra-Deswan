import { Contrast } from './Icons';

export default function ThemeToggle({ dark, onToggle }) {
    return (
        <button
            onClick={onToggle}
            aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="grid size-10 cursor-pointer place-items-center rounded-full border border-line text-muted transition-colors hover:border-stroke hover:text-fg"
        >
            <Contrast size={18} flipped={dark} />
        </button>
    );
}
