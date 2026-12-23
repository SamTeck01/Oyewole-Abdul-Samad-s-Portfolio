import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { Button } from './ui';
import { whatsapp } from '../data/services';
import { bySlug, shot } from '../data/projects';

/* Real screens, fanned out. x is a share of the card's own width.
   Every card opens its project. */
const cards = [
  { slug: 'tintashift', x: -128, y: 20, r: -10, z: 1 },
  { slug: 'pace', x: 128, y: 20, r: 10, z: 1 },
  { slug: 'orangecounty', x: -68, y: 7, r: -5, z: 2 },
  { slug: 'edukate', img: 'edukate-in-dashboard', x: 68, y: 7, r: 5, z: 2 },
  { slug: 'excel', img: 'excel-student-dashboard', x: 0, y: 0, r: 0, z: 3 },
].map((c) => ({ ...c, project: bySlug(c.slug), src: c.img ? shot(c.img) : bySlug(c.slug).desktop }));

const ease = [0.22, 1, 0.36, 1];

export default function Hero() {
  const still = useReducedMotion();
  return (
    <section id="home" className="bg-dark">
      <div className="relative overflow-hidden bg-paper text-dark rounded-b-4xl md:rounded-b-5xl pt-28 md:pt-32 lg:min-h-[min(100svh,960px)] flex flex-col">
        <div className="max_padd_container w-full text-center">
          <h1 className="mx-auto font-black tracking-[-0.015em] leading-[1.06] text-[36px] md:text-[52px] xl:text-[60px] max-w-[17ch] md:max-w-[20ch] text-balance">
            Premium websites and apps that grow your business
          </h1>
          <p className="mx-auto mt-5 max-w-md text-dark/75 text-base md:text-lg">I&apos;m Abdul Samad. I design and build them myself, down to the last detail.</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Button to="/work" tone="dark" className="!px-6 sm:!px-8">See my work</Button>
            <Button href={whatsapp("Hi Abdul Samad, I'd like to talk about a project.")} tone="lineDark" arrow={false} className="!px-6 sm:!px-8">Let&apos;s talk</Button>
          </div>
        </div>

        <div className="relative flex-1 min-h-[58vw] sm:min-h-[50vw] md:min-h-[36vw] lg:min-h-[330px] mt-10 md:mt-14">
          {cards.map((c, i) => (
            <motion.div
              key={c.slug}
              initial={still ? false : { x: '-50%', y: '40%', rotate: 0 }}
              animate={{ x: `${c.x - 50}%`, y: `${c.y}%`, rotate: c.r }}
              whileHover={still ? undefined : { y: `${c.y - 7}%`, rotate: c.r * 0.7 }}
              transition={{ duration: 0.9, ease, delay: 0.06 * (4 - i) }}
              style={{ zIndex: c.z }}
              className="absolute left-1/2 top-0 w-[80vw] sm:w-[68vw] md:w-[46vw] lg:w-[42vw] max-w-[620px]"
            >
              <Link to={c.project.path} aria-label={`See ${c.project.title}`} className="block rounded-xl md:rounded-2xl focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-dark">
                <img src={c.src} alt="" width="1440" height="900" draggable="false" className="block w-full h-auto rounded-xl md:rounded-2xl shadow-[0_24px_50px_-18px_rgba(20,21,15,0.45)]" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
