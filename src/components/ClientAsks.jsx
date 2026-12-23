import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

/* Real requests from real projects, in my words, not client quotes.
   When clients send approved quotes, they can go here with name and role. */
const asks = [
  { client: 'Zinos Kitchen', slug: 'zinos', ask: 'Orders should say where to deliver.', shipped: 'The order box now asks for the place on campus and puts it in the WhatsApp message.' },
  { client: 'TintaShift', slug: 'tintashift', ask: 'Let shoppers switch the colour and nail set in the hero, and make it good on phones.', shipped: 'A live colour picker on studio photos, with its own portrait layout for phones.' },
  { client: 'Miracle Akhimien', slug: 'miracle', ask: 'Black and white with some gold. Not flashy.', shipped: 'An editorial site where gold only touches the details that matter.' },
  { client: 'Pace Consults', slug: 'pace', ask: 'New team photos in, three old pictures out.', shipped: 'Live on the site the same morning.' },
];

export default function ClientAsks() {
  return (
    <section id="clients" className="pb-24 md:pb-36 bg-white text-dark">
      <div className="max_padd_container">
        <h2 className="text-[44px] md:text-[80px] xl:text-[104px] font-black uppercase tracking-tighter leading-[0.95] mb-14 md:mb-20">
          They asked 👋<br />I shipped
        </h2>
        <div className="grid md:grid-cols-2 gap-5 md:gap-6">
          {asks.map((a, i) => (
            <motion.div
              key={a.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: (i % 2) * 0.08 }}
              className="rounded-4xl bg-dark p-8 md:p-10 flex flex-col"
            >
              <h3 className="text-accent font-black text-xl mb-6">{a.client}</h3>
              <p className="font-outfit font-bold text-white text-2xl md:text-[32px] leading-tight md:leading-[1.12] tracking-tight mb-8">{a.ask}</p>
              <p className="text-white/70 border-t border-white/15 pt-6 mt-auto">{a.shipped}</p>
              <Link to={`/work/${a.slug}`} aria-label={`See the ${a.client} project`} className="mt-5 self-start font-bold text-white underline underline-offset-4 decoration-accent decoration-2 hover:text-accent">See the project</Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
