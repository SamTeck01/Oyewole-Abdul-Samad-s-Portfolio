import { Button, Reveal } from './ui';

export default function AboutTeaser() {
  return (
    <section id="about" className="bg-accent text-dark py-24 md:py-28">
      <div className="max_padd_container">
        <Reveal>
          <h2 className="font-outfit font-black tracking-[-0.02em] leading-[1.02] text-[32px] md:text-[48px] xl:text-[56px] max-w-[22ch] text-balance">
            Design, code and launch, all by one person who cares how it feels.
          </h2>
          <div className="mt-10 md:mt-14 flex flex-col md:flex-row md:items-center justify-between gap-8">
            <p className="max-w-xl text-dark text-lg md:text-xl leading-snug">
              I&apos;m Abdul Samad, a full-stack developer in Nigeria and the founder of Tiqra. You talk to me, not an account manager.
            </p>
            <Button to="/about" tone="dark" className="self-start hover:!bg-white hover:!text-dark">More about me</Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
