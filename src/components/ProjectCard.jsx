import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

const fadeUp = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0 },
};

export default function ProjectCard({ project, index }) {
    return (
        <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="group p-6 rounded-lg bg-card border border-line
                 hover:border-muted 
                 transition-all duration-300 flex flex-col"
        >
            <div className="flex items-start justify-between gap-3 mb-3">
                <div>
                    <h3 className="text-base font-semibold text-fg group-hover:text-fg transition-colors">
                        {project.title}
                    </h3>
                    <p className="font-mono text-xs text-muted mt-1">{project.subtitle}</p>
                </div>
                {project.link && project.link !== '#' ? (
                    <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${project.title}`}
                        className="p-2 rounded-lg text-muted hover:text-fg
                       hover:bg-card transition-all duration-200 flex-shrink-0"
                    >
                        <ExternalLink size={16} />
                    </a>
                ) : (
                    <span
                        className="p-2 rounded-lg text-line flex-shrink-0 cursor-not-allowed"
                        title="Link coming soon"
                        aria-label="Link coming soon"
                    >
                        <ExternalLink size={16} />
                    </span>
                )}
            </div>

            <p className="text-sm text-muted leading-relaxed flex-1">
                {project.description}
            </p>

            <div className="flex flex-wrap gap-2 mt-5">
                {project.technologies.map((tech) => (
                    <span
                        key={tech}
                        className="px-2 py-0.5 font-mono text-xs rounded-full bg-bg text-muted border border-line"
                    >
                        {tech}
                    </span>
                ))}
            </div>
        </motion.div>
    );
}
