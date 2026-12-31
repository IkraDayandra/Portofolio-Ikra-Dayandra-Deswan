import { useState, useId } from 'react';
import { motion } from 'framer-motion';
import Reveal from './Reveal';
import { Leader, Certificate, Expand } from './Icons';

const pill = 'inline-flex min-h-10 items-center gap-2 rounded-full border border-stroke px-5 text-xs font-semibold text-fg transition-colors hover:border-fg';

export default function ExperienceCard({ exp }) {
    const [expanded, setExpanded] = useState(false);
    const panelId = useId();
    const current = Boolean(exp.status);

    return (
        <Reveal className="relative grid gap-3 pb-16 pl-8 last:pb-0 md:grid-cols-[16rem_1fr] md:gap-0 md:pl-0">
            <span
                aria-hidden="true"
                className={`absolute top-2 -left-[5px] size-3 rounded-full border-2 md:left-[251px] ${current ? 'border-accent bg-accent ring-4 ring-accent/25' : 'border-stroke bg-bg'}`}
            />

            <div className="font-mono text-xs leading-relaxed text-muted md:sticky md:top-28 md:self-start md:pr-10 md:pt-1.5">
                <p className={current ? 'text-accent' : 'text-fg'}>{exp.date}</p>
                <p>{exp.location}</p>
            </div>

            <div className={current ? 'rounded-2xl bg-tint p-6 sm:p-8 md:ml-10' : 'md:ml-10 md:px-8'}>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                    <h3 className="text-2xl font-semibold tracking-tight text-fg sm:text-3xl">{exp.title}</h3>
                    {current && (
                        <span className="rounded-full bg-accent px-3 py-1 font-mono text-xs text-on-accent">{exp.status}</span>
                    )}
                </div>
                <p className="mt-1.5 font-medium text-fg">{exp.company}</p>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted">{exp.description}</p>

                <button
                    onClick={() => setExpanded((v) => !v)}
                    className="mt-3 inline-flex min-h-10 cursor-pointer items-center gap-2 text-sm font-medium text-fg hover:text-accent"
                    aria-expanded={expanded}
                    aria-controls={panelId}
                >
                    <Expand size={14} open={expanded} />
                    {expanded ? 'Show less' : 'Show responsibilities'}
                </button>

                <div id={panelId}>
                    {expanded && (
                        <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
                            <ul className="mt-3 max-w-2xl divide-y divide-line border-y border-line">
                                {exp.responsibilities.map((r) => (
                                    <li key={r} className="py-2.5 text-sm leading-relaxed text-muted">{r}</li>
                                ))}
                            </ul>

                            <div className="mt-5 flex flex-wrap gap-2">
                                {exp.technologies.map((tech) => (
                                    <span key={tech} className="rounded-md border border-line bg-card px-2.5 py-1 font-mono text-xs text-muted">
                                        {tech}
                                    </span>
                                ))}
                            </div>

                            {/* Certificate button — only shown if experience has a certificate */}
                            {exp.certificateFile && (
                                <div className="mt-5">
                                    <a
                                        href={`${import.meta.env.BASE_URL}${exp.certificateFile.replace(/^\//, '')}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={pill}
                                    >
                                        <Certificate />
                                        {exp.certificateLabel || 'View Certificate'}
                                    </a>
                                </div>
                            )}

                            {exp.portfolioLink && (
                                <div className="mt-5">
                                    <a href={exp.portfolioLink} target="_blank" rel="noopener noreferrer" className={pill}>
                                        <Leader to="up-right" size={14} />
                                        {exp.portfolioLabel || 'View Portfolio'}
                                    </a>
                                </div>
                            )}
                        </motion.div>
                    )}
                </div>
            </div>
        </Reveal>
    );
}
