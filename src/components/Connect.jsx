import { useState } from 'react';
import { HugeiconsIcon } from '@hugeicons/react';
import {
  WhatsappIcon, Linkedin01Icon, Github01Icon, UpworkIcon, MailSend01Icon,
  BrowserIcon, ShoppingBag03Icon, DashboardSquare02Icon, AiMagicIcon, HelpCircleIcon, SmartPhone01Icon,
} from '@hugeicons/core-free-icons';
import { bigTitle } from './ui';
import { whatsapp } from '../data/services';

const EMAIL = 'samadoye28@gmail.com';
const kinds = [
  ['Website', BrowserIcon, 'a website'], ['Online store', ShoppingBag03Icon, 'an online store'], ['Web app', DashboardSquare02Icon, 'a web app'], ['Mobile app', SmartPhone01Icon, 'a mobile app'],
  ['AI product', AiMagicIcon, 'an AI product'], ['Not sure yet', HelpCircleIcon, null],
];
const socials = [
  ['Email', `mailto:${EMAIL}`, MailSend01Icon], ['WhatsApp', whatsapp("Hi Abdul Samad, I'd like to talk about a project."), WhatsappIcon],
  ['LinkedIn', 'https://www.linkedin.com/in/abdul-samad-oyewole-36b1a635b/', Linkedin01Icon],
  ['GitHub', 'https://github.com/SamTeck01', Github01Icon], ['Upwork', 'https://www.upwork.com/freelancers/~01a9e7570a64422593', UpworkIcon],
];
const field = 'mt-3 block w-full h-14 rounded-2xl border-[1.5px] border-dark/45 bg-white px-[18px] text-base md:text-[17px] font-regular text-dark placeholder:text-dark/60 focus:outline focus:outline-[3px] focus:outline-moss focus:border-transparent';

/* The brief goes out through the visitor's own WhatsApp or email. Nothing is
   stored or sent by this site. Every answer is optional. */
export default function Connect() {
  const [kind, setKind] = useState('Website');
  const [v, setV] = useState({ about: '', when: '', budget: '' });
  const set = (k) => (e) => setV({ ...v, [k]: e.target.value });

  const want = kinds.find(([k]) => k === kind)[2];
  const text = [
    `Hi Abdul Samad, ${want ? `I need ${want}` : "I have a project and I'm not sure what I need yet"}.`,
    v.about.trim() && `My business: ${v.about.trim()}`,
    v.when.trim() && `When: ${v.when.trim()}`,
    v.budget.trim() && `Budget: ${v.budget.trim()}`,
  ].filter(Boolean).join('\n');

  return (
    <section id="contact" className="scroll-mt-16 bg-dark text-white py-20 md:py-32">
      <div className="max_padd_container grid lg:grid-cols-[1fr,1.15fr] gap-x-20 gap-y-10">
        <div className="flex flex-col">
          <h2 className={bigTitle}>Tell me what you need</h2>
          <p className="mt-5 text-white/75 text-base md:text-[19px] leading-normal max-w-[38ch]">
            Four quick answers. It opens WhatsApp with your message already written, and it comes straight to me.
          </p>
          <ul className="mt-8 lg:mt-auto flex flex-wrap gap-1 -ml-2.5">
            {socials.map(([name, url, icon]) => (
              <li key={name}>
                <a href={url} aria-label={name} {...(url.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})} className="flexCenter w-14 h-14 rounded-full hover:bg-accent hover:text-dark transition-colors">
                  <HugeiconsIcon icon={icon} size={34} strokeWidth={1.6} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <form
          onSubmit={(e) => { e.preventDefault(); window.open(whatsapp(text), '_blank', 'noopener'); }}
          className="bg-paper text-dark rounded-2xl md:rounded-[20px] p-6 md:p-9 flex flex-col gap-7"
        >
          <fieldset>
            <legend className="font-bold text-base md:text-lg">What are we making?</legend>
            <div className="mt-3 flex flex-wrap gap-2 md:gap-2.5">
              {kinds.map(([k, icon]) => (
                <label key={k} className={`relative inline-flex items-center gap-2 md:gap-2.5 h-12 md:h-[52px] pl-3 pr-3.5 md:pl-4 md:pr-5 rounded-2xl border-[1.5px] font-bold text-sm md:text-base cursor-pointer transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-moss ${kind === k ? 'bg-dark border-dark text-paper' : 'border-dark/25 hover:border-dark'}`}>
                  <input type="radio" name="kind" value={k} checked={kind === k} onChange={() => setKind(k)} className="absolute inset-0 opacity-0 cursor-pointer" />
                  <HugeiconsIcon icon={icon} size={26} strokeWidth={1.6} />{k}
                </label>
              ))}
            </div>
          </fieldset>
          <label className="font-bold text-base md:text-lg">What does your business do?
            <input type="text" maxLength={300} value={v.about} onChange={set('about')} placeholder="We run a skincare brand" className={field} />
          </label>
          <div className="grid sm:grid-cols-2 gap-x-4 gap-y-7">
            <label className="font-bold text-base md:text-lg">When do you need it?
              <input type="text" maxLength={80} value={v.when} onChange={set('when')} placeholder="In about a month" className={field} />
            </label>
            <label className="font-bold text-base md:text-lg">Budget, if you have one
              <input type="text" maxLength={80} value={v.budget} onChange={set('budget')} placeholder="Any amount or currency" className={field} />
            </label>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <button type="submit" className="inline-flex items-center gap-3 h-[60px] px-7 rounded-full bg-dark text-paper font-black text-[17px] hover:bg-moss transition-colors">
              <HugeiconsIcon icon={WhatsappIcon} size={28} strokeWidth={1.8} />Send on WhatsApp
            </button>
            <a href={`mailto:${EMAIL}?subject=${encodeURIComponent('A project for you')}&body=${encodeURIComponent(text)}`} className="py-3 font-bold text-base underline underline-offset-4 decoration-dark/30 decoration-2 hover:decoration-dark">Send by email</a>
          </div>
        </form>
      </div>
    </section>
  );
}
