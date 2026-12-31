import { useState } from 'react';
import { contact } from '../data/portfolio';
import Reveal from './Reveal';
import { Leader } from './Icons';

export default function Contact() {
    const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
    const [submitted, setSubmitted] = useState(false);
    const [errors, setErrors] = useState({});

    const validate = () => {
        const e = {};
        if (!form.name.trim()) e.name = 'Name is required.';
        if (!form.email.trim()) e.email = 'Email is required.';
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email.';
        if (!form.subject.trim()) e.subject = 'Subject is required.';
        if (!form.message.trim()) e.message = 'Message is required.';
        return e;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((f) => ({ ...f, [name]: value }));
        if (errors[name]) setErrors((err) => ({ ...err, [name]: '' }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const errs = validate();
        if (Object.keys(errs).length > 0) { setErrors(errs); return; }
        // No backend on GitHub Pages: hand the message to the visitor's email app.
        // The form keeps its values because we cannot know whether an app opened.
        const body = `${form.message.trim()}\n\n${form.name.trim()}\n${form.email.trim()}`.replace(/\r?\n/g, '\r\n');
        window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(form.subject.trim())}&body=${encodeURIComponent(body)}`;
        setSubmitted(true);
    };

    const field = (name, label, placeholder, extra) => ({
        name, label, placeholder, value: form[name], error: errors[name], onChange: handleChange, ...extra,
    });

    return (
        <section id="contact" className="border-t border-line px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
            <div className="mx-auto max-w-6xl">
                <Reveal className="mb-14">
                    <h2 className="text-[clamp(3rem,10vw,7.5rem)] font-semibold leading-[0.95] tracking-[-0.055em] text-fg">
                        {contact.title}
                    </h2>
                    <p className="mt-6 max-w-xl text-lg text-muted">{contact.text}</p>
                </Reveal>

                <div className="grid gap-14 lg:grid-cols-2">
                    <Reveal>
                        <dl className="border-t border-line">
                            <ContactInfoItem label="Email" value={contact.email} href={`mailto:${contact.email}`} />
                            <ContactInfoItem label="LinkedIn" value={contact.linkedinLabel} href={contact.linkedin} external />
                            <ContactInfoItem label="Location" value={contact.location} />
                        </dl>
                        <p className="mt-8 flex items-center gap-3 text-sm font-medium text-fg">
                            <span className="size-2 shrink-0 rounded-full bg-emerald-500" aria-hidden="true" />
                            {contact.footerNote}
                        </p>
                    </Reveal>

                    <Reveal delay={0.1} className="rounded-3xl border border-line bg-card p-6 sm:p-10">
                        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
                            <div className="grid gap-6 sm:grid-cols-2">
                                <FormField {...field('name', 'Name', 'Your name', { type: 'text' })} />
                                <FormField {...field('email', 'Email', 'your@email.com', { type: 'email' })} />
                            </div>
                            <FormField {...field('subject', 'Subject', "What's this about?", { type: 'text' })} />
                            <FormField {...field('message', 'Message', 'Tell me about your project or opportunity...', { as: 'textarea', rows: 4 })} />
                            <button
                                type="submit"
                                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-accent [--dot:currentColor] px-8 py-3.5 text-sm font-semibold text-on-accent transition hover:opacity-90 active:scale-95 sm:w-auto sm:self-start"
                            >
                                Send via Email
                                <Leader />
                            </button>
                            <p role="status" className="text-sm leading-relaxed text-muted empty:hidden">
                                {submitted && (
                                    <>
                                        Your email app should open with this message ready. Press send there to finish.
                                        If nothing opened, write to <a href={`mailto:${contact.email}`} className="text-fg underline underline-offset-4 hover:text-accent">{contact.email}</a>.
                                    </>
                                )}
                            </p>
                        </form>
                    </Reveal>
                </div>
            </div>
        </section>
    );
}

function FormField({ label, error, as = 'input', ...props }) {
    const Tag = as;
    const id = `contact-${props.name}`;
    return (
        <div>
            <label htmlFor={id} className="block font-mono text-xs text-muted">
                {label} <span className="text-danger">*</span>
            </label>
            <Tag
                id={id}
                {...props}
                className={`w-full resize-none rounded-none border-b bg-transparent py-2.5 text-base text-fg placeholder:text-muted focus:border-accent focus:shadow-[0_1px_0_0_var(--accent)] ${error ? 'border-danger' : 'border-stroke'}`}
                aria-invalid={!!error}
                aria-describedby={error ? `${id}-error` : undefined}
            />
            {error && <p id={`${id}-error`} className="mt-1.5 text-xs text-danger">{error}</p>}
        </div>
    );
}

function ContactInfoItem({ label, value, href, external }) {
    const size = 'text-lg sm:text-2xl font-medium tracking-tight text-fg break-all';
    return (
        <div className="border-b border-line py-5">
            <dt className="mb-1 font-mono text-xs text-muted">{label}</dt>
            <dd>
                {href ? (
                    <a
                        href={href}
                        target={external ? '_blank' : undefined}
                        rel={external ? 'noopener noreferrer' : undefined}
                        className={`${size} flex min-h-10 items-center justify-between gap-4 transition-colors hover:text-accent`}
                    >
                        {value}
                        <Leader to="up-right" size={20} />
                    </a>
                ) : (
                    <span className={size}>{value}</span>
                )}
            </dd>
        </div>
    );
}
