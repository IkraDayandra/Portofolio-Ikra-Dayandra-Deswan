import { about, currentFocus } from '../data/portfolio';
import Reveal, { SectionHeading } from './Reveal';

export default function About() {
    const [lead, ...rest] = about.text.split('\n\n');

    return (
        <section id="about" className="border-t border-line px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
            <div className="mx-auto max-w-6xl">
                <SectionHeading title="About Me" />

                <div className="grid gap-14 lg:grid-cols-[1.6fr_1fr] lg:gap-20">
                    <Reveal>
                        <p className="max-w-3xl text-2xl leading-snug tracking-[-0.015em] text-fg sm:text-[1.75rem]">{lead}</p>
                        {rest.map((para) => (
                            <p key={para} className="mt-6 max-w-2xl leading-relaxed text-muted">{para}</p>
                        ))}
                    </Reveal>

                    <Reveal delay={0.1}>
                        <h3 className="border-b border-fg pb-3 font-mono text-sm font-medium text-fg">Current Focus</h3>
                        <ul>
                            {currentFocus.map((item) => (
                                <li key={item} className="flex gap-4 border-b border-line py-4">
                                    <span className="mt-2.5 h-px w-4 shrink-0 bg-accent" aria-hidden="true" />
                                    <span className="text-sm leading-relaxed text-muted">{item}</span>
                                </li>
                            ))}
                        </ul>
                    </Reveal>
                </div>
            </div>
        </section>
    );
}
