import { projects } from '../data/portfolio';
import ProjectCard from './ProjectCard';
import { SectionHeading } from './Reveal';

export default function Projects() {
    return (
        <section id="projects" className="border-t border-line px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
            <div className="mx-auto max-w-6xl">
                <SectionHeading title="Featured Projects">
                    Internal web applications I built as a Web Developer Intern at PERURI.
                </SectionHeading>

                <div className="grid gap-6 lg:grid-cols-2">
                    {projects.map((project, i) => (
                        <ProjectCard key={project.id} project={project} wide={i === 0} delay={i === 2 ? 0.1 : 0} />
                    ))}
                </div>
            </div>
        </section>
    );
}
