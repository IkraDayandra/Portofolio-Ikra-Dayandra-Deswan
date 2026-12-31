import { education } from '../data/portfolio';
import Reveal, { SectionHeading } from './Reveal';

const column = 'border-t border-line pt-5';
const columnTitle = 'mb-4 font-mono text-sm font-medium text-accent';

export default function Education() {
    return (
        <section id="education" className="border-t border-line px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
            <div className="mx-auto max-w-6xl">
                <SectionHeading title="Education" />

                <Reveal>
                    <h3 className="max-w-4xl text-4xl font-semibold leading-[1.05] tracking-[-0.035em] text-fg sm:text-7xl">
                        {education.degree}
                    </h3>
                    <p className="mt-4 text-xl text-fg sm:text-2xl">{education.school}</p>
                    <p className="mt-3 flex flex-wrap gap-x-6 gap-y-1 font-mono text-xs text-muted">
                        <span>{education.date}</span>
                        <span>{education.location}</span>
                    </p>

                    <div className="mt-14 grid gap-10 md:grid-cols-3">
                        <div className={column}>
                            <h4 className={columnTitle}>Focus Areas</h4>
                            <ul className="space-y-2 text-fg">
                                {education.focusAreas.map((area) => <li key={area}>{area}</li>)}
                            </ul>
                        </div>
                        <div className={column}>
                            <h4 className={columnTitle}>Relevant Coursework</h4>
                            <ul className="space-y-2 text-fg">
                                {education.coursework.map((course) => <li key={course}>{course}</li>)}
                            </ul>
                        </div>
                        <div className={column}>
                            <h4 className={columnTitle}>Minor</h4>
                            <p className="text-fg">{education.minor}</p>
                        </div>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}
