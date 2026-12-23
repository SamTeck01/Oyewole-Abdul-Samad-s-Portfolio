import photo from '../assets/samteck picture.jpg';
import resume from '../assets/Abdul-Samad-Oyewole-Resume.pdf';
import Experience from '../components/Experience';
import Connect from '../components/Connect';
import { Button, Reveal } from '../components/ui';

const skills = [
  ['Front end', 'React, Next.js, TypeScript, Tailwind CSS'],
  ['Back end', 'Node.js, REST APIs, Supabase, Appwrite, PostgreSQL'],
  ['3D and motion', 'Three.js, WebGL, Framer Motion'],
  ['AI', 'LLMs, document search with pgvector'],
  ['Mobile', 'React Native, Flutter'],
  ['Design', 'Figma, accessibility, product thinking'],
];

export default function About() {
  return (
    <div className="overflow-x-clip">
      <section className="bg-dark pt-32 md:pt-44 pb-20 md:pb-32">
        <div className="max_padd_container grid lg:grid-cols-12 gap-14 lg:gap-12 items-center">
          <div className="lg:col-span-7">
            <h1 className="font-black uppercase tracking-[-0.055em] leading-[0.88] text-white text-[56px] md:text-[104px] xl:text-[128px]">
              I sweat <br />the small <br />stuff 👋
            </h1>
            <p className="mt-8 md:mt-10 max-w-xl text-xl md:text-2xl text-white/80">
              I&apos;m Abdul Samad Oyewole, a full-stack developer in Nigeria. I founded Tiqra and lead the front end at Food Bridge.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Button to="/work">See my work</Button>
              <Button href={resume} tone="lineLight" arrow={false} download>Download CV</Button>
            </div>
          </div>
          <div className="lg:col-span-5 relative isolate max-w-[460px] w-full mx-auto">
            <div className="absolute inset-0 -z-10 rounded-[40px] bg-purple rotate-6 translate-x-3 translate-y-3" />
            <img src={photo} alt="Abdul Samad Oyewole" className="w-full rounded-[40px] grayscale contrast-110" />
          </div>
        </div>
      </section>

      <section className="bg-white text-dark py-20 md:py-36">
        <Reveal className="max_padd_container">
          <h2 className="sr-only">How I work</h2>
          <p className="font-outfit font-semibold text-dark tracking-tight text-[28px] md:text-[52px] leading-[1.15] max-w-[24ch] md:max-w-[26ch]">
            I think like a founder and build like an engineer. If something loads slowly, moves badly or confuses people, it isn&apos;t finished.
          </p>
        </Reveal>
      </section>

      <Experience />

      <section id="skills" className="scroll-mt-20 bg-white text-dark py-20 md:py-36">
        <div className="max_padd_container grid lg:grid-cols-12 gap-10">
          <h2 className="lg:col-span-5 font-black uppercase tracking-tighter leading-[0.92] text-[44px] md:text-[80px]">What I <br />use 💪</h2>
          <dl className="lg:col-span-7">
            {skills.map(([k, v]) => (
              <div key={k} className="grid sm:grid-cols-[200px,1fr] gap-x-6 gap-y-1 py-6 border-t border-dark/15 last:border-b">
                <dt className="font-black text-xl">{k}</dt>
                <dd className="font-inter text-lg text-dark/75">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <Connect />
    </div>
  );
}
