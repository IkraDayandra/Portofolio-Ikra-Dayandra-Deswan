import { skills } from '../data/portfolio';
import Reveal, { SectionHeading } from './Reveal';

export default function SkillGrid() {
    return (
        <section id="skills" className="border-t border-line px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
            <div className="mx-auto max-w-6xl">
                <SectionHeading title="Technical Skills">
                    Documentation skills backed by hands-on web development experience.
                </SectionHeading>

                <div className="border-t border-fg">
                    {skills.map((group) => (
                        <Reveal key={group.category}>
                            <div className="group grid gap-3 border-b border-line py-7 md:grid-cols-[16rem_1fr] md:items-baseline">
                                <h3 className="font-mono text-sm text-muted transition-colors group-hover:text-accent">{group.category}</h3>
                                <ul className="flex flex-wrap gap-y-1 text-xl font-medium tracking-tight text-muted transition-colors group-hover:text-fg [@media(hover:none)]:text-fg sm:text-3xl">
                                    {group.items.map((item) => (
                                        <li key={item} className="after:mx-3 after:font-light after:text-stroke after:content-['/'] last:after:content-none">
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
