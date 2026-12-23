/* eslint-disable react/prop-types */
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HugeiconsIcon } from '@hugeicons/react';
import { ArrowUpRight01Icon, SentIcon } from '@hugeicons/core-free-icons';
import MotionClip from '../components/MotionClip';
import NotFound from './NotFound';
import { bySlug, nextAfter } from '../data/projects';

const WHATSAPP = 'https://wa.me/2349023036748';

function Reveal({ children, className = '' }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}

const h2 = 'text-[34px] md:text-[50px] font-black uppercase tracking-tighter leading-[0.98]';

function Story({ title, text: [headline, body] }) {
  return (
    <div className="grid md:grid-cols-12 gap-x-12 gap-y-6">
      <h2 className={`${h2} md:col-span-4 md:sticky md:top-28 self-start`}>{title}</h2>
      <Reveal className="md:col-span-8 max-w-3xl">
        <p className="font-outfit font-semibold text-dark text-2xl md:text-4xl leading-tight md:leading-[1.18] tracking-tight">{headline}</p>
        <p className="mt-6 text-dark/70 leading-relaxed md:leading-relaxed">{body}</p>
      </Reveal>
    </div>
  );
}

function Shot({ src, caption, alt, className = '' }) {
  return (
    <figure className={className}>
      <div className="rounded-3xl md:rounded-4xl overflow-hidden border border-dark/10 bg-dark/5">
        <img src={src} alt={alt} loading="lazy" decoding="async" width="1440" height="900" className="block w-full h-auto" />
      </div>
      {caption && <figcaption className="mt-3 text-base text-dark/60 font-inter">{caption}</figcaption>}
    </figure>
  );
}

/* Wide screens go big, then in pairs. Phones sit together in one band. */
function Gallery({ p }) {
  const wide = p.gallery.filter((g) => !g.phone);
  const phones = [p.mobile && { src: p.mobile }, ...p.gallery.filter((g) => g.phone)].filter(Boolean);
  const [lead, ...rest] = wide;
  const beside = lead && phones.length === 1;
  return (
    <div className="grid md:grid-cols-12 gap-x-6 gap-y-10 md:gap-x-8 md:gap-y-14 items-start">
      {lead && <Shot {...lead} alt={`${p.title}: ${lead.caption}`} className={beside ? 'md:col-span-8' : 'md:col-span-12'} />}
      {phones.length > 0 && (
        <figure className={beside ? 'md:col-span-4' : 'md:col-span-12 min-w-0 -mx-6 md:mx-0'}>
          <div
            className={`bg-dark/[0.06] md:rounded-4xl ${beside ? 'rounded-3xl flexCenter p-8 md:p-7' : `flex snap-x snap-mandatory overflow-x-auto gap-5 md:gap-8 px-6 py-10 md:p-14 ${phones.length < 6 ? 'lg:justify-center' : ''}`}`}
            {...(beside ? {} : { tabIndex: 0, role: 'group', 'aria-label': `${p.title} on a phone, ${phones.length} screens` })}
          >
            {phones.map((g, i) => (
              <img key={g.src} src={g.src} alt={`${p.title} on a phone${phones.length > 1 ? `, screen ${i + 1}` : ''}`} loading="lazy" decoding="async" width="390" height="844" className={`block h-auto rounded-[28px] border-[6px] border-dark shadow-xl ${beside ? 'w-full max-w-[230px]' : `shrink-0 snap-center w-[230px] ${phones.length < 6 ? 'lg:shrink lg:min-w-0' : ''}`}`} />
            ))}
          </div>
          <figcaption className={`mt-3 text-base text-dark/60 font-inter ${beside ? '' : 'px-6 md:px-0'}`}>On a phone.</figcaption>
        </figure>
      )}
      {rest.map((g, i) => (
        <Shot key={g.src} {...g} alt={`${p.title}: ${g.caption}`} className={rest.length % 2 && i === rest.length - 1 ? 'md:col-span-12' : 'md:col-span-6'} />
      ))}
      {p.sample && <p className="md:col-span-12 text-base md:text-base text-dark/60">Signed-in screens show sample data, not real customers.</p>}
    </div>
  );
}

export default function CaseStudy() {
  const { slug } = useParams();
  const p = bySlug(slug);
  if (!p) return <NotFound />;
  const next = nextAfter(slug);
  // Long names need a smaller size to stay on one or two lines.
  const long = p.title.length > 11;

  return (
    <article key={slug} className="overflow-x-clip">
      <header className="bg-dark pt-32 md:pt-40">
        <div className="max_padd_container">
          <nav aria-label="Breadcrumb" className="mb-6 md:mb-8 font-inter text-base text-white/60">
            <Link to="/work" className="hover:text-accent underline-offset-4 hover:underline">Work</Link>
            <span aria-hidden="true"> / </span>
            <span aria-current="page">{p.title}</span>
          </nav>
          <h1 className={`font-black uppercase text-white leading-[0.86] tracking-[-0.055em] text-balance ${long ? 'text-[clamp(46px,10vw,150px)]' : 'text-[clamp(56px,13vw,196px)]'}`}>
            {p.title}
          </h1>
          <div className="mt-8 md:mt-10 mb-12 md:mb-14 grid md:grid-cols-12 gap-6 md:gap-12 md:items-end">
            <p className="md:col-span-7 text-white text-xl md:text-2xl leading-snug">{p.lead}</p>
            <ul className="md:col-span-5 flex flex-wrap gap-2 md:justify-end">
              {[p.type, ...p.tags.slice(0, 3)].map((t) => (
                <li key={t} className="px-4 py-1.5 rounded-full bg-white/10 text-white/80 text-sm font-bold">{t}</li>
              ))}
            </ul>
          </div>
        </div>
        {/* The screenshot sits half on black, half on white */}
        <div className="bg-[linear-gradient(to_bottom,#080808_55%,#fff_55%)]">
          <div className="max_padd_container">
            <div className="rounded-3xl md:rounded-5xl overflow-hidden border border-white/15 shadow-2xl bg-dark">
              {p.video ? (
                <MotionClip src={p.video} poster={p.desktop} label={`${p.title} in motion`} />
              ) : (
                <img src={p.desktop} alt={`${p.title} home page`} width="1440" height="900" {...{ fetchpriority: 'high' }} className="block w-full h-auto" />
              )}
            </div>
          </div>
        </div>
      </header>

      <div className="bg-white text-dark">
        <div className="max_padd_container py-16 md:py-24 space-y-20 md:space-y-32">
          <dl className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-8 border-t-2 border-dark pt-6">
            {[['Role', p.role], ['Year', p.year], ['Built with', p.tags.join(', ')]].map(([k, v]) => (
              <div key={k}>
                <dt className="font-inter text-base text-dark/60">{k}</dt>
                <dd className="mt-1 font-bold text-lg leading-snug">{v}</dd>
              </div>
            ))}
            {p.link && <div>
              <dt className="font-inter text-base text-dark/60">Live site</dt>
              <dd className="mt-1 font-bold text-lg leading-snug">
                <a href={p.link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-purple-ink underline underline-offset-4 hover:text-dark">
                  Open {p.title} <HugeiconsIcon icon={ArrowUpRight01Icon} size={18} strokeWidth={2.5} />
                </a>
              </dd>
            </div>}
          </dl>

          <Story title="The problem" text={p.problem} />
          <Story title="What I built" text={p.built} />

          <Gallery p={p} />
        </div>
      </div>

      {p.hard && (
        <section className="bg-dark py-20 md:py-32">
          <div className="max_padd_container">
            <h2 className={`${h2} text-white mb-10 md:mb-14`}>Hard parts 🔧</h2>
            {p.hard.map(([title, text]) => (
              <div key={title} className="grid md:grid-cols-2 gap-x-12 gap-y-3 py-7 border-t border-white/15">
                <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tighter leading-none text-white">{title}</h3>
                <p className="text-white/70 leading-relaxed md:leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {p.numbers && (
        <section className="bg-white text-dark py-20 md:py-32">
          <div className="max_padd_container">
            <h2 className={`${h2} mb-10 md:mb-14`}>In numbers</h2>
            <dl className="flex flex-col md:flex-row gap-5">
              {p.numbers.map(([n, label]) => (
                <div key={label} className="flex-1 flex flex-col-reverse justify-end bg-dark rounded-4xl p-8 md:p-9">
                  <dt className="font-inter text-lg text-white/70 leading-snug">{label}</dt>
                  <dd className="mb-4 font-black text-accent text-[42px] lg:text-[58px] tracking-tighter leading-none">{n}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      )}

      <section className={`bg-dark py-20 md:py-32 ${p.hard && !p.numbers ? 'border-t border-white/15' : ''}`}>
        <div className="max_padd_container grid md:grid-cols-12 gap-10 md:gap-14 items-center">
          <div className="md:col-span-5">
            <p>Next project</p>
            <h2 className="mt-3 mb-8 text-[40px] md:text-[64px] font-black uppercase tracking-tighter leading-[0.92] text-white">
              <Link to={next.path} className="hover:text-accent transition-colors">{next.title}</Link>
            </h2>
            <div className="flex flex-wrap gap-3">
              <a href={`${WHATSAPP}?text=${encodeURIComponent(`Hi Abdul Samad, I saw your ${p.title} project and I'd like something similar.`)}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 px-7 min-h-[54px] rounded-full bg-accent text-dark font-black hover:bg-white transition-colors">
                <HugeiconsIcon icon={SentIcon} size={20} color="currentColor" strokeWidth={2.5} /> Let&apos;s talk
              </a>
              <Link to="/work" className="inline-flex items-center px-7 min-h-[54px] rounded-full border-2 border-white/25 text-white font-black hover:border-white transition-colors">All projects</Link>
            </div>
          </div>
          <Link to={next.path} tabIndex={-1} aria-hidden="true" className="group md:col-span-7 block rounded-3xl md:rounded-5xl overflow-hidden border border-white/15">
            <img src={next.desktop} alt="" loading="lazy" width="1440" height="900" className="block w-full h-auto transition-transform duration-700 group-hover:scale-[1.03]" />
          </Link>
        </div>
      </section>
    </article>
  );
}
