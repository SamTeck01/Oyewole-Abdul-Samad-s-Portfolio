/* eslint-disable react/prop-types */
import { useEffect, useRef, useState } from 'react';
import { HugeiconsIcon } from '@hugeicons/react';
import { PauseIcon, PlayIcon } from '@hugeicons/core-free-icons';

/* Silent looping clip. Plays only while on screen, has a pause button, and
   stays on its still picture for people who prefer less motion. */
export default function MotionClip({ src, poster, label, ratio = 'aspect-[16/10]', fill = false, className = '' }) {
  const ref = useRef(null);
  const wanted = useRef(true);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) wanted.current = false;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && wanted.current) video.play().catch(() => {});
      else video.pause();
    }, { threshold: 0.25 });
    io.observe(video);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    const video = ref.current;
    wanted.current = video.paused;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  return (
    <div className={`${fill ? 'absolute inset-0' : 'relative'} ${className}`}>
      <video
        ref={ref}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="none"
        width="1280"
        height="800"
        aria-label={label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className={`block w-full object-cover object-top ${fill ? 'h-full' : `h-auto ${ratio}`}`}
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? 'Pause video' : 'Play video'}
        className="absolute z-10 bottom-3 right-3 md:bottom-6 md:right-6 w-11 h-11 md:w-14 md:h-14 rounded-full bg-dark text-accent border border-white/20 flexCenter hover:bg-accent hover:text-dark transition-colors"
      >
        <HugeiconsIcon icon={playing ? PauseIcon : PlayIcon} size={22} color="currentColor" strokeWidth={2.5} />
      </button>
    </div>
  );
}
