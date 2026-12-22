import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="bg-dark min-h-[80vh] flex items-center pt-32 pb-20">
      <div className="max_padd_container w-full">
        <h1 className="text-[48px] md:text-[96px] font-black uppercase tracking-tighter leading-[0.9] text-white">Page not found 😏</h1>
        <p className="mt-6 mb-10">That link is old or mistyped.</p>
        <div className="flex flex-wrap gap-4">
          <Link to="/work" className="px-8 py-4 rounded-full bg-accent text-dark font-black hover:bg-white transition-colors">See my work</Link>
          <Link to="/" className="px-8 py-4 rounded-full border-2 border-white/20 text-white font-black hover:border-white transition-colors">Go home</Link>
        </div>
      </div>
    </section>
  );
}
