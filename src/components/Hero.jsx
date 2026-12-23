import { Button } from './ui';
import HeroFilm from './HeroFilm';

const names = ['Pace Consults', 'Excel Academy', 'TintaShift', 'Toyes Tech', 'Vemu Homes', 'Miracle Akhimien', 'Hassan Creates', 'Zinos Kitchen', 'IQ Photography'];

export default function Hero() {
  return (
    <section id="home" className="bg-paper text-dark pt-32 md:pt-40">
      <div className="px-6 text-center">
        <h1 className="rise mx-auto font-black !tracking-[-0.045em] leading-[1.05] text-[34px] min-[400px]:text-[38px] md:text-[52px] xl:text-[64px] text-balance">
          Your business is good. <br className="hidden md:block" />Your website should prove it.
        </h1>
        <p className="rise [animation-delay:.08s] mx-auto mt-5 md:mt-6 max-w-[50ch] text-dark/75 text-base md:text-[19px] leading-normal">
          I&apos;m Abdul Samad. I design and build premium websites, stores and apps, from the first sketch to launch day.
        </p>
        <div className="rise [animation-delay:.16s] mt-7 md:mt-8 flex flex-wrap justify-center gap-2 sm:gap-3">
          <Button to="/#contact" tone="dark" className="!px-5 sm:!px-8 !gap-2 sm:!gap-3">Start a project</Button>
          <Button to="/work" tone="lineDark" arrow={false} className="!px-5 sm:!px-8 !gap-2 sm:!gap-3">See the work</Button>
        </div>
      </div>
      <div className="rise [animation-delay:.24s] mt-10 md:mt-14 px-3 md:px-6">
        <HeroFilm />
      </div>
      <div className="marquee-wrap overflow-hidden mt-10 md:mt-14 [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
        <div className="marquee flex w-max">
          {[0, 1].map((k) => (
            <ul key={k} aria-label={k ? undefined : 'Built for'} aria-hidden={k ? 'true' : undefined} className="flex shrink-0">
              {names.map((n) => <li key={n} className="px-6 md:px-8 font-outfit font-medium text-lg md:text-[22px] tracking-[-0.03em] text-dark/70 whitespace-nowrap">{n}</li>)}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
