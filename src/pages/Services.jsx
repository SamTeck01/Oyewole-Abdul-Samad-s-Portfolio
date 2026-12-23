import { Link } from 'react-router-dom';
import FAQ from '../components/FAQ';
import Connect from '../components/Connect';
import { Button, Reveal } from '../components/ui';
import { services, steps, whatsapp } from '../data/services';
import { bySlug } from '../data/projects';

export default function Services() {
  return (
    <div className="overflow-x-clip">
      <section className="bg-dark pt-36 md:pt-52 pb-16 md:pb-28">
        <div className="max_padd_container">
          <h1 className="font-black uppercase tracking-[-0.055em] leading-[0.88] text-white text-[52px] md:text-[112px] xl:text-[150px]">
            Built to feel <br />expensive 🚀
          </h1>
          <p className="mt-8 md:mt-12 max-w-2xl text-xl md:text-2xl text-white/80">
            Considered design, smooth motion and fast pages, whatever you need built.
          </p>
        </div>
      </section>

      <div className="bg-white text-dark rounded-t-4xl md:rounded-t-5xl">
        <div className="max_padd_container">
          {services.map((s) => (
            <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`} className="scroll-mt-20 py-20 md:py-32 border-b-2 border-dark/10 last:border-0">
              <h2 id={`${s.id}-title`} className="font-black uppercase tracking-tighter leading-[0.92] text-[44px] md:text-[88px] mb-8 md:mb-12">{s.title}</h2>
              <div className="grid lg:grid-cols-12 gap-x-12 gap-y-10">
                <div className="lg:col-span-7">
                  <p className="font-outfit font-semibold text-dark text-2xl md:text-[34px] leading-tight md:leading-[1.2] tracking-tight">{s.pitch}</p>
                  <Button href={whatsapp(`Hi Abdul Samad, I'd like a quote for: ${s.title}.`)} className="mt-9 hover:!bg-dark hover:!text-white">Get a quote</Button>
                </div>
                <ul className="lg:col-span-5 font-bold text-lg">
                  {s.includes.map((x) => <li key={x} className="py-4 border-t border-dark/15 last:border-b">{x}</li>)}
                </ul>
              </div>
              <Reveal className="mt-12 md:mt-16 -mx-6 px-6 md:mx-0 md:px-0 flex md:grid md:grid-cols-3 gap-4 md:gap-6 overflow-x-auto snap-x snap-mandatory scroll-px-6">
                {s.work.map(bySlug).map((p) => (
                  <Link key={p.slug} to={p.path} className="group block shrink-0 w-[78vw] max-w-[420px] md:w-auto snap-start">
                    <span className="block rounded-2xl md:rounded-3xl overflow-hidden bg-dark/5 border border-dark/10">
                      <img src={p.desktop} alt="" loading="lazy" decoding="async" width="1440" height="900" className="block w-full h-auto transition-transform duration-700 group-hover:scale-[1.04]" />
                    </span>
                    <span className="mt-3 block font-black text-lg group-hover:text-purple-ink">{p.title}</span>
                  </Link>
                ))}
              </Reveal>
            </section>
          ))}
        </div>
      </div>

      <section className="bg-accent text-dark py-20 md:py-32">
        <div className="max_padd_container">
          <h2 className="font-black uppercase tracking-tighter leading-[0.92] text-[44px] md:text-[88px] mb-12 md:mb-20">How it goes</h2>
          <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
            {steps.map(([title, text], i) => (
              <li key={title} className="border-t-[3px] border-dark pt-5">
                <h3 className="font-black text-2xl tracking-tight">{i + 1}. {title}</h3>
                <p className="mt-3 text-dark text-lg">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <FAQ />
      <Connect />
    </div>
  );
}
