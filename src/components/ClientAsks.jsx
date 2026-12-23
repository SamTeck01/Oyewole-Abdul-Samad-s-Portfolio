import { Link } from 'react-router-dom';
import { bigTitle } from './ui';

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
    <section id="clients" className="pb-24 md:pb-32 bg-paper text-dark">
      <div className="max_padd_container">
        <h2 className={`${bigTitle} mb-8 md:mb-10`}>They asked, I shipped</h2>
        <ul className="border-b border-dark/15">
          {asks.map((a) => (
            <li key={a.slug} className="grid md:grid-cols-[180px,1.2fr,1fr] gap-x-10 gap-y-3 md:items-baseline py-7 md:py-8 border-t border-dark/15">
              <Link to={`/work/${a.slug}`} className="justify-self-start font-bold text-base md:text-[17px] underline underline-offset-4 decoration-dark/25 decoration-2 hover:decoration-dark">{a.client}</Link>
              <p className="font-outfit font-medium text-dark text-xl md:text-[23px] leading-snug tracking-[-0.03em]">{a.ask}</p>
              <p className="text-dark/75 text-base md:text-[17px] leading-normal">{a.shipped}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
