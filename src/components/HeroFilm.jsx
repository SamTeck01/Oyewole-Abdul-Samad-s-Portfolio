import { useEffect, useRef, useState } from 'react';
import { HugeiconsIcon } from '@hugeicons/react';
import { PauseIcon, PlayIcon } from '@hugeicons/core-free-icons';
import wide from '../assets/motion/wall.mp4';
import tall from '../assets/motion/wall-phone.mp4';
import wideStill from '../assets/motion/wall.webp';
import tallStill from '../assets/motion/wall-phone.webp';

const PHONE = '(max-width: 767px)';

/* The project wall. The still picture paints first; the film loads after and
   covers it. It stays still for people who prefer less motion. */
export default function HeroFilm() {
  const ref = useRef(null);
  const wanted = useRef(true);
  const [src, setSrc] = useState(null);
  const [playing, setPlaying] = useState(false);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) wanted.current = false;
    const mq = window.matchMedia(PHONE);
    const pick = () => { setShown(false); setSrc(mq.matches ? tall : wide); };
    pick();
    mq.addEventListener('change', pick);
    return () => mq.removeEventListener('change', pick);
  }, []);

  useEffect(() => {
    const video = ref.current;
    if (!src) return undefined;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && wanted.current) video.play().catch(() => {});
      else video.pause();
    }, { threshold: 0.1 });
    io.observe(video);
    return () => io.disconnect();
  }, [src]);

  const toggle = () => {
    const video = ref.current;
    wanted.current = video.paused;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  return (
    <div className="relative overflow-hidden rounded-2xl md:rounded-[24px] bg-dark shadow-[0_50px_100px_-40px_rgba(19,21,13,.6)] aspect-[4/5] md:aspect-video">
      <picture>
        <source media={PHONE} srcSet={tallStill} />
        {/* eslint-disable-next-line react/no-unknown-property */}
        <img src={wideStill} alt="A wall of websites and apps I built, including Pace Consults, Excel Academy and TintaShift" width="1600" height="900" fetchpriority="high" className="absolute inset-0 w-full h-full object-cover" />
      </picture>
      <video
        ref={ref} src={src || undefined} muted loop playsInline preload="none" aria-hidden="true"
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onTimeUpdate={() => { if (!shown) setShown(true); }}
        className={`absolute inset-0 w-full h-full object-cover ${shown ? '' : 'opacity-0'}`}
      />
      <button type="button" onClick={toggle} aria-label={playing ? 'Pause film' : 'Play film'} className="absolute z-10 bottom-4 right-4 md:bottom-7 md:right-7 w-12 h-12 md:w-14 md:h-14 rounded-full bg-paper text-dark flexCenter hover:bg-accent transition-colors">
        <HugeiconsIcon icon={playing ? PauseIcon : PlayIcon} size={24} color="currentColor" strokeWidth={2} />
      </button>
    </div>
  );
}
