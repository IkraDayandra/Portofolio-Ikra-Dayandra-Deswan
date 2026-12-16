import { motion } from 'framer-motion';
import { GraduationCap, MapPin, Calendar, BookOpen } from 'lucide-react';
import { education } from '../data/portfolio';

const fadeUp = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0 },
};

export default function Education() {
    return (
        <section id="education" className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-line">
            <div className="max-w-4xl mx-auto">
                <motion.div
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.5 }}
                    className="mb-12"
                >
                    <span className="font-mono text-xs uppercase tracking-widest text-muted">
                        06 / Academic
                    </span>
                    <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-fg mt-3">
                        Education
                    </h2>
                </motion.div>

                <motion.div
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="p-8 rounded-lg bg-card border border-line"
                >
                    <div className="flex items-start gap-5 flex-wrap">
                        <div className="w-12 h-12 rounded-lg bg-bg border border-line flex items-center justify-center flex-shrink-0">
                            <GraduationCap size={24} className="text-muted" />
                        </div>
                        <div className="flex-1">
                            <h3 className="text-xl font-semibold text-fg">{education.degree}</h3>
                            <p className="text-muted mt-0.5">{education.school}</p>
                            <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2 font-mono text-xs text-muted">
                                <span className="flex items-center gap-1">
                                    <Calendar size={12} />
                                    {education.date}
                                </span>
                                <span className="flex items-center gap-1">
                                    <MapPin size={12} />
                                    {education.location}
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-line pt-6">
                        <div>
                            <h4 className="font-mono text-xs uppercase tracking-widest text-muted mb-3">
                                Focus Areas
                            </h4>
                            <ul className="space-y-2">
                                {education.focusAreas.map((area) => (
                                    <li key={area} className="flex items-center gap-2 text-sm text-muted">
                                        <span className="w-1 h-1 rounded-full bg-muted" />
                                        {area}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-mono text-xs uppercase tracking-widest text-muted mb-3">
                                Relevant Coursework
                            </h4>
                            <div className="flex flex-wrap gap-2">
                                {education.coursework.map((course) => (
                                    <span
                                        key={course}
                                        className="flex items-center gap-1.5 px-3 py-1.5 font-mono text-xs rounded-full bg-bg text-muted border border-line"
                                    >
                                        <BookOpen size={11} className="text-muted" />
                                        {course}
                                    </span>
                                ))}
                            </div>
                            <div className="mt-4">
                                <span className="text-xs text-muted">Minor: </span>
                                <span className="font-mono text-xs text-fg">{education.minor}</span>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
