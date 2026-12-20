import React, { useEffect, useRef, useState } from 'react';
import {
  FiArrowUpRight, FiDownload, FiMail, FiCopy, FiCheck, FiSun, FiMoon, FiMenu, FiX, FiArrowRight,
} from 'react-icons/fi';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import portrait from './assets/Profile.png';
import { profile, stats, focusAreas, experience, skills, education } from './data';

const NAV = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

/* ---------- hooks ---------- */

function useTheme() {
  const [theme, setTheme] = useState(() =>
    document.documentElement.classList.contains('dark') ? 'dark' : 'light'
  );
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);
  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    // Only remember an explicit choice; otherwise keep following the system setting.
    try {
      localStorage.setItem('theme', next);
    } catch {
      /* storage unavailable: theme still applies for this visit */
    }
  };
  return [theme, toggle];
}

function useActiveSection(ids) {
  const [active, setActive] = useState(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [ids]);
  return active;
}

function useScrolled(offset = 16) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > offset);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [offset]);
  return scrolled;
}

/* ---------- primitives ---------- */

function Reveal({ children, className = '', delay = 0, as: Tag = 'div' }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { rootMargin: '0px 0px -8% 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return (
    <Tag
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-500 ease-out motion-reduce:transition-none ${
        shown ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3 motion-reduce:opacity-100 motion-reduce:translate-y-0'
      } ${className}`}
    >
      {children}
    </Tag>
  );
}

function SectionHeading({ label, title, children }) {
  return (
    <Reveal className="max-w-2xl">
      <p className="text-sm font-medium text-emerald-700 dark:text-emerald-400">{label}</p>
      <h2 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-900 dark:text-white text-balance">
        {title}
      </h2>
      {children && <p className="mt-4 text-zinc-600 dark:text-zinc-400 leading-relaxed">{children}</p>}
    </Reveal>
  );
}

function Tag({ children }) {
  return (
    <span className="inline-flex items-center rounded-md bg-zinc-100 dark:bg-zinc-800/70 px-2 py-0.5 text-xs text-zinc-600 dark:text-zinc-400">
      {children}
    </span>
  );
}

const card = 'rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60';

/* ---------- sections ---------- */

function Nav({ theme, toggleTheme }) {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(NAV.map((n) => n.id));
  const scrolled = useScrolled();

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open
          ? 'border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50/90 dark:bg-zinc-950/90 backdrop-blur-md'
          : 'border-b border-transparent'
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#top" className="text-[15px] font-semibold tracking-tight text-zinc-900 dark:text-white">
          {profile.name}
        </a>

        <ul className="hidden md:flex items-center gap-7">
          {NAV.map((n) => (
            <li key={n.id}>
              <a
                href={`#${n.id}`}
                className={`text-sm transition-colors ${
                  active === n.id
                    ? 'text-zinc-900 dark:text-white'
                    : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white'
                }`}
              >
                {n.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            className="grid h-9 w-9 place-items-center rounded-lg text-zinc-600 hover:bg-zinc-200/60 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white transition-colors"
          >
            {theme === 'dark' ? <FiSun /> : <FiMoon />}
          </button>
          <a
            href={profile.resume.href}
            download={profile.resume.downloadName}
            className="hidden sm:inline-flex items-center gap-2 rounded-lg bg-zinc-900 dark:bg-white px-4 py-2 text-sm font-medium text-white dark:text-zinc-900 hover:bg-zinc-700 dark:hover:bg-zinc-200 transition-colors"
          >
            <FiDownload className="text-[13px]" />
            Resume
          </a>
          <button
            type="button"
            className="md:hidden grid h-9 w-9 place-items-center rounded-lg text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200/60 dark:hover:bg-zinc-800"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="md:hidden border-t border-zinc-200 dark:border-zinc-800 px-4 pb-4 pt-2">
          {NAV.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              onClick={() => setOpen(false)}
              className="flex items-center justify-between rounded-lg px-2 py-3 text-zinc-700 dark:text-zinc-300"
            >
              {n.label} <FiArrowRight className="text-zinc-400" />
            </a>
          ))}
          <a
            href={profile.resume.href}
            download={profile.resume.downloadName}
            className="mt-2 flex items-center justify-center gap-2 rounded-lg bg-zinc-900 dark:bg-white px-4 py-3 font-medium text-white dark:text-zinc-900"
          >
            <FiDownload /> Download resume
          </a>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="px-4 sm:px-6 pt-28 sm:pt-36 pb-16 sm:pb-20">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <Reveal>
            <p className="inline-flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Currently {profile.currentRole}
            </p>
          </Reveal>

          <Reveal delay={60}>
            <h1 className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-zinc-900 dark:text-white leading-[1.08]">
              Hi, I&apos;m {profile.firstName}.
            </h1>
            <p className="mt-6 max-w-xl text-lg sm:text-xl leading-relaxed text-zinc-600 dark:text-zinc-400 text-pretty">
              {profile.intro}
            </p>
          </Reveal>

          <Reveal delay={120} className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-lg bg-zinc-900 dark:bg-white px-5 py-3 text-sm font-medium text-white dark:text-zinc-900 hover:bg-zinc-700 dark:hover:bg-zinc-200 transition-colors"
            >
              Get in touch
              <FiArrowRight className="transition-transform group-hover:translate-x-0.5" />
            </a>
            <div className="flex items-center gap-1">
              <SocialIcon href={profile.links.linkedin} label="LinkedIn"><FaLinkedinIn /></SocialIcon>
              <SocialIcon href={profile.links.github} label="GitHub"><FaGithub /></SocialIcon>
              <SocialIcon href={`mailto:${profile.email}`} label="Email"><FiMail /></SocialIcon>
            </div>
          </Reveal>

          <Reveal delay={180}>
            <dl className="mt-12 flex flex-wrap gap-x-10 gap-y-4 border-t border-zinc-200 dark:border-zinc-800 pt-6">
              {stats.map((s) => (
                <div key={s.label}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="text-sm text-zinc-500 dark:text-zinc-400">
                    <span className="block text-2xl font-semibold tracking-tight text-zinc-900 dark:text-white">{s.value}</span>
                    {s.label}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <Reveal delay={100} className="lg:col-span-5">
          <div className="relative mx-auto aspect-square w-full max-w-[19rem] sm:max-w-sm lg:max-w-[26rem]">
            {/* soft glow behind the photo */}
            <div
              aria-hidden="true"
              className="absolute -inset-10 rounded-full bg-[radial-gradient(circle,rgba(16,185,129,0.6),rgba(56,189,248,0.3)_50%,transparent_72%)] blur-3xl motion-safe:animate-glow"
            />
            {/* slowly rotating light ring */}
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,#10b981,#38bdf8,#a7f3d0_30%,transparent_45%,transparent_55%,#10b981)] shadow-[0_0_40px_rgba(16,185,129,0.45)] motion-safe:animate-[spin_8s_linear_infinite]"
            />
            <div className="absolute inset-[8px] overflow-hidden rounded-full bg-white ring-[3px] ring-zinc-50 dark:ring-zinc-950">
              <img
                src={portrait}
                alt={`Portrait of ${profile.name}`}
                className="h-full w-full object-cover object-[50%_15%]"
              />
              {/* light sheen across the photo */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,transparent_30%,rgba(255,255,255,0.35)_45%,transparent_60%)] bg-[length:250%_100%] motion-safe:animate-sheen"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function SocialIcon({ href, label, children }) {
  const external = href.startsWith('http');
  return (
    <a
      href={href}
      aria-label={label}
      title={label}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className="grid h-11 w-11 place-items-center rounded-lg text-lg text-zinc-500 hover:bg-zinc-200/60 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white transition-colors"
    >
      {children}
    </a>
  );
}

function About() {
  return (
    <section id="about" className="scroll-mt-20 px-4 sm:px-6 py-20 sm:py-24 border-t border-zinc-200 dark:border-zinc-800">
      <div className="mx-auto max-w-6xl">
        <SectionHeading label="What I do" title="The kind of work I enjoy">
          I like owning a feature end to end: designing the data model, writing the API and building the
          screens people actually use.
        </SectionHeading>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {focusAreas.map((f, i) => (
            <Reveal key={f.title} delay={i * 70} className={`${card} p-6`}>
              <h3 className="text-lg font-semibold tracking-tight text-zinc-900 dark:text-white">{f.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-400">{f.body}</p>
              <div className="mt-5 flex flex-wrap gap-1.5">
                {f.tags.map((t) => <Tag key={t}>{t}</Tag>)}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="scroll-mt-20 px-4 sm:px-6 py-20 sm:py-24 border-t border-zinc-200 dark:border-zinc-800">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <SectionHeading label="Experience" title="Where I've worked">
              I started as a trainee in 2023 and have worked on client projects and in-house products since.
            </SectionHeading>
          </div>
        </div>

        <div className="lg:col-span-8 space-y-4">
          {experience.map((job, i) => (
            <Reveal key={job.company} delay={i * 50} className={`${card} p-6 sm:p-8`}>
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-white">{job.company}</h3>
                <span className="text-sm tabular-nums text-zinc-500 dark:text-zinc-400">{job.period}</span>
              </div>

              <ol className="mt-6 space-y-8 border-l border-zinc-200 dark:border-zinc-800">
                {job.roles.map((role) => (
                  <li key={role.title} className="relative pl-6">
                    <span
                      className={`absolute -left-[5px] top-[7px] h-[9px] w-[9px] rounded-full ring-4 ring-white dark:ring-zinc-900 ${
                        role.current ? 'bg-emerald-500' : 'bg-zinc-300 dark:bg-zinc-600'
                      }`}
                    />
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <h4 className="font-medium text-zinc-900 dark:text-white">{role.title}</h4>
                      <span className="text-sm tabular-nums text-zinc-500 dark:text-zinc-400">{role.period}</span>
                    </div>
                    <ul className="mt-3 space-y-2">
                      {role.bullets.map((b) => (
                        <li key={b} className="flex gap-3 text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-400">
                          <span className="mt-[11px] h-1 w-1 shrink-0 rounded-full bg-zinc-400 dark:bg-zinc-600" />
                          {b}
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>

              <div className="mt-6 flex flex-wrap gap-1.5 border-t border-zinc-200 dark:border-zinc-800 pt-5">
                {job.stack.map((s) => <Tag key={s}>{s}</Tag>)}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="scroll-mt-20 px-4 sm:px-6 py-20 sm:py-24 border-t border-zinc-200 dark:border-zinc-800">
      <div className="mx-auto max-w-6xl">
        <SectionHeading label="Skills" title="Languages, frameworks and tools">
          What I use at work, plus a few things I&apos;ve picked up along the way.
        </SectionHeading>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((g, i) => {
            // Stretch the last card so the final row of the 3-column grid has no gap.
            const isLast = i === skills.length - 1;
            const span = isLast ? { 1: 'lg:col-span-3', 2: 'lg:col-span-2' }[skills.length % 3] || '' : '';
            return (
              <Reveal key={g.group} delay={(i % 3) * 60} className={`${card} p-6 ${span}`}>
                <h3 className="text-sm font-semibold text-zinc-900 dark:text-white">{g.group}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {g.items.map(({ name, icon: Icon, color, dark }) => (
                    <li
                      key={name}
                      style={color ? { '--brand': color, '--brand-dark': dark || color } : undefined}
                      className={`flex items-center gap-2 rounded-lg border px-3 py-1.5 text-sm text-zinc-800 dark:text-zinc-200 ${
                        color ? 'skill-chip' : 'border-zinc-300 dark:border-zinc-700 bg-zinc-900/[0.04] dark:bg-white/[0.06]'
                      }`}
                    >
                      <Icon aria-hidden="true" className={`text-base ${color ? 'skill-icon' : 'text-zinc-900 dark:text-white'}`} />
                      {name}
                    </li>
                  ))}
                </ul>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Education() {
  return (
    <section id="education" className="scroll-mt-20 px-4 sm:px-6 py-20 sm:py-24 border-t border-zinc-200 dark:border-zinc-800">
      <div className="mx-auto max-w-6xl">
        <SectionHeading label="Education" title="Studies" />
        <ul className="mt-10 divide-y divide-zinc-200 dark:divide-zinc-800 border-y border-zinc-200 dark:border-zinc-800">
          {education.map((e, i) => (
            <Reveal
              as="li"
              key={e.degree}
              delay={i * 60}
              className="grid gap-1 py-6 sm:grid-cols-12 sm:items-baseline sm:gap-6"
            >
              <span className="text-sm tabular-nums text-zinc-500 dark:text-zinc-400 sm:col-span-2">{e.period}</span>
              <h3 className="font-medium text-zinc-900 dark:text-white sm:col-span-6">{e.degree}</h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 sm:col-span-4 sm:text-right">{e.school}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="contact" className="scroll-mt-20 px-4 sm:px-6 py-20 sm:py-24 border-t border-zinc-200 dark:border-zinc-800">
      <Reveal className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-emerald-700 dark:text-emerald-400">Contact</p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-900 dark:text-white">
            Let&apos;s talk
          </h2>
          <p className="mt-4 text-zinc-600 dark:text-zinc-400 leading-relaxed">
            If you have a role, a project or just a question, send me an email. I usually reply within a day or two.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 rounded-lg bg-zinc-900 dark:bg-white px-5 py-3 text-sm font-medium text-white dark:text-zinc-900 hover:bg-zinc-700 dark:hover:bg-zinc-200 transition-colors"
            >
              <FiMail /> {profile.email}
            </a>
            <button
              type="button"
              onClick={copy}
              aria-label="Copy email address"
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 dark:border-zinc-700 px-4 py-3 text-sm text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200/60 dark:hover:bg-zinc-800 transition-colors"
            >
              {copied ? <><FiCheck /> Copied</> : <><FiCopy /> Copy</>}
            </button>
          </div>

          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white underline-offset-4 hover:underline"
            >
              LinkedIn <FiArrowUpRight />
            </a>
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white underline-offset-4 hover:underline"
            >
              GitHub <FiArrowUpRight />
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function Footer() {
  return (
    <footer className="px-4 sm:px-6 pb-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 border-t border-zinc-200 dark:border-zinc-800 pt-8 text-sm text-zinc-500 dark:text-zinc-400 sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <a href="#top" className="hover:text-zinc-900 dark:hover:text-white transition-colors">Back to top</a>
      </div>
    </footer>
  );
}

function App() {
  const [theme, toggleTheme] = useTheme();
  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100 antialiased selection:bg-emerald-500/20">
      <Nav theme={theme} toggleTheme={toggleTheme} />
      <main>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
