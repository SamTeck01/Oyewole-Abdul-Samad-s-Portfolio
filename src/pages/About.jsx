import resume from '../assets/Abdul-Samad-Oyewole-Resume.pdf';
import Experience from '../components/Experience';
import Connect from '../components/Connect';
import { Button, Reveal } from '../components/ui';

const skills = [
  ['Languages', 'JavaScript, TypeScript, SQL, Dart'],
  ['Front end', 'React, Next.js, Tailwind CSS, Vite'],
  ['Back end', 'Node.js, Express, REST APIs, PostgreSQL, MongoDB, Supabase, Firebase, Appwrite'],
  ['3D and motion', 'Three.js, WebGL, Framer Motion'],
  ['AI', 'LLMs, document search with pgvector'],
  ['Mobile', 'React Native, Flutter'],
  ['Design', 'Figma, accessibility, product thinking'],
];

export default function About() {
  return (
    <div className="overflow-x-clip">
      <section className="bg-dark pt-32 md:pt-44 pb-20 md:pb-32">
        <div className="max_padd_container">
          <div>
            <h1 className="font-black tracking-[-0.02em] leading-[1.06] text-white text-[42px] md:text-[64px] xl:text-[64px]">
              I sweat the small stuff
            </h1>
            <p className="mt-8 md:mt-10 max-w-xl text-xl md:text-2xl text-white/80">
              I&apos;m Abdul Samad Oyewole, a full-stack developer. Most of my work is front end. I founded Tiqra and lead the front end at Food Bridge.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Button to="/work">See my work</Button>
              <Button href={resume} tone="lineLight" arrow={false} download>Download CV</Button>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-paper text-dark py-20 md:py-28">
        <Reveal className="max_padd_container">
          <h2 className="sr-only">How I work</h2>
          <p className="font-outfit font-semibold text-dark tracking-[-0.02em] text-[28px] md:text-[36px] leading-[1.15] max-w-[24ch] md:max-w-[26ch]">
            I think like a founder and build like an engineer. If something loads slowly, moves badly or confuses people, it isn&apos;t finished.
          </p>
        </Reveal>
      </section>

      <Experience />

      <section id="skills" className="scroll-mt-20 bg-paper text-dark py-20 md:py-28">
        <div className="max_padd_container grid lg:grid-cols-12 gap-10">
          <h2 className="lg:col-span-5 font-black tracking-[-0.02em] leading-[1.06] text-[36px] md:text-[56px]">What I use</h2>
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
