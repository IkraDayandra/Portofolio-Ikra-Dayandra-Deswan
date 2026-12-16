import { motion } from 'framer-motion';
import { projects } from '../data/portfolio';
import ProjectCard from './ProjectCard';

const fadeUp = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0 },
};

export default function Projects() {
    return (
        <section id="projects" className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-line">
            <div className="max-w-6xl mx-auto">
                <motion.div
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.5 }}
                    className="mb-12"
                >
                    <span className="font-mono text-xs uppercase tracking-widest text-muted">
                        04 / Work
                    </span>
                    <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-fg mt-3">
                        Featured Projects
                    </h2>
                    <p className="mt-3 text-muted text-sm max-w-xl">
                        Internal web applications I built as a Web Developer Intern at PERURI.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {projects.map((project, i) => (
                        <ProjectCard key={project.id} project={project} index={i} />
                    ))}
                </div>
            </div>
        </section>
    );
}
