import { BrowserIcon, ShoppingBag03Icon, DashboardSquare02Icon, AiMagicIcon, Call02Icon, PaintBoardIcon, CodeIcon, Rocket01Icon } from '@hugeicons/core-free-icons';

export const WHATSAPP = 'https://wa.me/2349023036748';
export const whatsapp = (text) => `${WHATSAPP}?text=${encodeURIComponent(text)}`;

/* `work` lists project slugs shown as proof. Keep them real. */
export const services = [
  {
    id: 'websites', icon: BrowserIcon, title: 'Business websites', short: 'People check you online before they call. I build the site that makes them call.',
    pitch: 'A fast website that makes your business look as good as it is, and turns visitors into calls, bookings and enquiries.',
    includes: ['Designed for you, no templates', 'Built for phones first', 'Ready for Google', 'WhatsApp and contact forms'],
    work: ['pace', 'miracle', 'oonava'],
  },
  {
    id: 'stores', icon: ShoppingBag03Icon, title: 'Online stores', short: 'Products shown properly, a quick checkout, and an admin you run yourself.',
    pitch: 'Your products shown properly, a checkout that is quick, and an admin where you manage orders and stock yourself.',
    includes: ['Product and stock management', 'Payments and checkout', 'Order dashboard', 'WhatsApp ordering if you prefer it'],
    work: ['tintashift', 'fancelux', 'toyes'],
  },
  {
    id: 'apps', icon: DashboardSquare02Icon, title: 'Web and mobile apps', short: 'Learning platforms, booking systems and shop tills, in React, React Native and Flutter.',
    pitch: 'Learning platforms, booking systems, admin panels and SaaS products for web and phones, from the database to the last pixel.',
    includes: ['Web, Android and iOS', 'User accounts and dashboards', 'Database and APIs', 'Bookings, courses and payments'],
    work: ['excel', 'gtech', 'vemu'],
  },
  {
    id: 'ai', icon: AiMagicIcon, title: 'AI products', short: 'Assistants that answer from your own documents and show where the answer came from.',
    pitch: 'Assistants that answer from your own documents and show the source, and automations that take repeat work off your team.',
    includes: ['Chat on your own documents', 'Answers with sources', 'Lead capture and follow-up', 'Connected to tools you use'],
    work: ['labbridge', 'edukate', 'recall'],
  },
];

export const steps = [
  [Call02Icon, 'Free call', 'You tell me about the business. I tell you what I would build, and the price.'],
  [PaintBoardIcon, 'Design', 'You see how it looks and approve it before I build anything.'],
  [CodeIcon, 'Build', 'You get a private link and watch it come together.'],
  [Rocket01Icon, 'Launch', 'I set up the domain and hosting, launch it, and stay on for support.'],
];
