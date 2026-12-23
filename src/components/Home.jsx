import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Hero from './Hero';
import FeaturedWork from './FeaturedWork';
import ClientAsks from './ClientAsks';
import MoreWork from './MoreWork';
import Stack from './Stack';
import Playground from './Playground';
import ServicesTeaser from './ServicesTeaser';
import Process from './Process';
import AboutTeaser from './AboutTeaser';
import Connect from './Connect';

/* Sections that used to be on this page. Old shared links still land right. */
const moved = { '#experience': '/about#experience', '#skills': '/about#skills', '#faq': '/services#faq' };

/* Proof first: the work, the stack, what you can order, how it goes, what clients
   asked for, then one short form. Detail lives on /work, /services and /about. */
export default function Home() {
  const { hash } = useLocation();
  const navigate = useNavigate();
  useEffect(() => { if (moved[hash]) navigate(moved[hash], { replace: true }); }, [hash, navigate]);
  return (
    <div className="bg-paper overflow-x-clip">
      <Hero />
      <FeaturedWork />
      <MoreWork />
      <Playground />
      <Stack />
      <ServicesTeaser />
      <Process />
      <ClientAsks />
      <AboutTeaser />
      <Connect />
    </div>
  );
}
