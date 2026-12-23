import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import Header from "./components/header";
import Home from './components/Home';
import ScrollManager from './components/ScrollManager';
import Footer from './pages/Footer';
import Work from './pages/Work';
import Services from './pages/Services';
import About from './pages/About';
import CaseStudy from './pages/CaseStudy';
import NotFound from './pages/NotFound';

/* Router-free shell so the build can prerender it with a StaticRouter
   (see src/entry-server.jsx). The browser wraps it in BrowserRouter. */
export function AppShell() {
  const { pathname, key } = useLocation();
  return (
    <div className="text-tertiary">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-full focus:bg-accent focus:text-dark focus:font-black"
      >
        Skip to content
      </a>
      <ScrollManager />
      <Header />
      {/* New pages fade in. The first page is already there, so it does not. */}
      <main id="main" key={pathname} className={key === 'default' ? undefined : 'page-in'}>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/services' element={<Services />} />
          <Route path='/about' element={<About />} />
          <Route path='/work' element={<Work />} />
          <Route path='/work/:slug' element={<CaseStudy />} />
          <Route path='*' element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
