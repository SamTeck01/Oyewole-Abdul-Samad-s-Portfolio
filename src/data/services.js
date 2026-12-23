import { BrowserIcon, ShoppingBag03Icon, DashboardSquare02Icon, AiMagicIcon } from '@hugeicons/core-free-icons';

export const WHATSAPP = 'https://wa.me/2349023036748';
export const whatsapp = (text) => `${WHATSAPP}?text=${encodeURIComponent(text)}`;

/* `work` lists project slugs shown as proof. Keep them real. */
export const services = [
  {
    id: 'websites', icon: BrowserIcon, title: 'Business websites', short: 'Look as good as the work you do.',
    pitch: 'A fast website that makes your business look as good as it is, and turns visitors into calls, bookings and enquiries.',
    includes: ['Designed for you, no templates', 'Built for phones first', 'Ready for Google', 'WhatsApp and contact forms'],
    work: ['orangecounty', 'pace', 'miracle'],
  },
  {
    id: 'stores', icon: ShoppingBag03Icon, title: 'Online stores', short: 'A store people enjoy buying from.',
    pitch: 'Your products shown properly, a checkout that is quick, and an admin where you manage orders and stock yourself.',
    includes: ['Product and stock management', 'Payments and checkout', 'Order dashboard', 'WhatsApp ordering if you prefer it'],
    work: ['tintashift', 'fancelux', 'toyes'],
  },
  {
    id: 'apps', icon: DashboardSquare02Icon, title: 'Web apps', short: 'Platforms, dashboards and SaaS.',
    pitch: 'Learning platforms, booking systems, admin panels and SaaS products, from the database to the last pixel.',
    includes: ['User accounts', 'Admin dashboards', 'Database and APIs', 'Bookings, courses and payments'],
    work: ['excel', 'gtech', 'vemu'],
  },
  {
    id: 'ai', icon: AiMagicIcon, title: 'AI products', short: 'Assistants that know your business.',
    pitch: 'Assistants that answer from your own documents and show the source, and automations that take repeat work off your team.',
    includes: ['Chat on your own documents', 'Answers with sources', 'Lead capture and follow-up', 'Connected to tools you use'],
    work: ['labbridge', 'edukate', 'recall'],
  },
];

export const steps = [
  ['Free call', 'We talk about your business, goals and budget. You get a clear plan and quote.'],
  ['Design', 'You see and approve how it looks before any build starts.'],
  ['Build', 'You get regular updates and a live preview link you can check anytime.'],
  ['Launch and support', 'Domain, hosting and launch handled, with support after.'],
];
