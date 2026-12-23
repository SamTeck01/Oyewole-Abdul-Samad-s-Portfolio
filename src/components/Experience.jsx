import { bigTitle } from './ui';

const experiences = [
  {
    role: "Founder, CTO & Frontend Engineer",
    company: "Tiqra",
    period: "2026 to now",
    description: "I founded Tiqra, which helps founders decide whether to go ahead, change course or drop an idea. I built the Next.js front end, from surveys to the final report, and the Truth Layer Engine that flags answers you can't trust.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"]
  },
  {
    role: "Full-Stack Developer / Frontend Technical Lead",
    company: "Food Bridge",
    period: "2026 to now",
    description: "I build the core app and its dashboards in Next.js, connect it to Appwrite, and lead the front end alongside other engineers.",
    stack: ["Next.js", "React", "Tailwind CSS", "Appwrite", "Vercel"]
  },
  {
    role: "Frontend Developer",
    company: "Bee Energy Hive",
    period: "2025 to now",
    description: "I built and launched the company website, and I look after its features and back-end connections.",
    stack: ["React", "Next.js", "Tailwind CSS", "Node.js", "REST APIs"]
  },
  {
    role: "React Developer",
    company: "Efemsoft",
    period: "2024 to 2025",
    description: "I built responsive interfaces and reusable parts for client and in-house apps, connected to Node.js APIs.",
    stack: ["React", "JavaScript", "Bootstrap", "Node.js", "REST APIs"]
  }
];

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-10 py-20 md:py-28 bg-dark">
      <div className="max_padd_container">
        <h2 className={`${bigTitle} text-white mb-10 md:mb-14`}>Where I&apos;ve worked</h2>
        <ul className="border-b border-white/15">
          {experiences.map((x) => (
            <li key={x.company} className="grid lg:grid-cols-[1fr,1.35fr] gap-x-16 gap-y-4 py-8 md:py-10 border-t border-white/15">
              <div>
                <h3 className="font-black text-white text-[22px] md:text-[28px] leading-tight">{x.company}</h3>
                <p className="mt-2 text-accent text-base md:text-[17px] leading-snug">{x.role}</p>
                <p className="mt-1 text-white/70 text-base md:text-[17px] leading-snug">{x.period}</p>
              </div>
              <div>
                <p className="text-white/85 text-base md:text-[19px] leading-normal">{x.description}</p>
                <p className="mt-3 text-white/60 text-base md:text-base">{x.stack.join(', ')}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
