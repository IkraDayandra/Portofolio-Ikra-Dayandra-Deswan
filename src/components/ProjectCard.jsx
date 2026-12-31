import ProjectArt from './ProjectArt';
import Reveal from './Reveal';
import { Leader } from './Icons';

export default function ProjectCard({ project, wide, delay }) {
    const live = project.link && project.link !== '#';

    return (
        <Reveal delay={delay} className={wide ? 'lg:col-span-2' : ''}>
            <article
                className={`group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-card transition-colors hover:border-accent has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-accent ${wide ? 'lg:grid lg:grid-cols-[1fr_1.35fr]' : ''}`}
            >
                <div className={`drafting-dots border-line bg-tint px-2 pt-2 ${wide ? 'lg:order-2 lg:flex lg:items-center lg:border-l lg:p-6' : 'border-b'}`}>
                    <ProjectArt id={project.id} />
                </div>

                <div className={`flex flex-1 flex-col p-6 sm:p-8 ${wide ? 'lg:justify-center lg:p-10' : ''}`}>
                    <p className="mb-2 font-mono text-xs text-muted">{project.subtitle}</p>
                    <h3 className={`font-semibold tracking-tight text-fg ${wide ? 'text-3xl lg:text-4xl' : 'text-2xl'}`}>
                        {live ? (
                            <a
                                href={project.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="outline-none! after:absolute after:inset-0 after:z-10"
                            >
                                {project.title}
                            </a>
                        ) : project.title}
                    </h3>
                    <p className="mt-4 text-sm leading-relaxed text-muted">{project.description}</p>

                    <div className="mt-6 flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                            <span key={tech} className="rounded-md border border-line px-2.5 py-1 font-mono text-xs text-muted">
                                {tech}
                            </span>
                        ))}
                    </div>

                    <div className={`flex items-center justify-end pt-6 ${wide ? '' : 'mt-auto'}`}>
                        {live ? (
                            <span aria-hidden="true" className="grid size-12 place-items-center rounded-full border border-stroke text-fg transition group-hover:border-accent group-hover:bg-accent group-hover:text-on-accent group-hover:[--dot:currentColor] motion-safe:group-hover:rotate-45">
                                <Leader to="up-right" size={20} />
                            </span>
                        ) : (
                            <span className="flex h-12 items-center font-mono text-xs text-muted">Link coming soon</span>
                        )}
                    </div>
                </div>
            </article>
        </Reveal>
    );
}
