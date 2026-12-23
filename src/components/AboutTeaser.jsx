import { Button, bigTitle } from './ui';

export default function AboutTeaser() {
  return (
    <section id="about" className="bg-dark text-white rounded-t-3xl md:rounded-t-[36px] py-20 md:py-28">
      <div className="max_padd_container grid lg:grid-cols-[1.35fr,1fr] gap-x-20 gap-y-8 lg:items-end">
        <h2 className={`${bigTitle} text-balance`}>You talk to the person who designs it, builds it and launches it.</h2>
        <div>
          <p className="text-white/80 text-base md:text-[19px] leading-normal">I&apos;m Abdul Samad, a full-stack developer in Nigeria and the founder of Tiqra. I work with clients here and abroad, and I care about how every screen feels.</p>
          <Button to="/about" className="mt-7">More about me</Button>
        </div>
      </div>
    </section>
  );
}
