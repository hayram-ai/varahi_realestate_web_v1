import { useEffect, useState } from 'react';
import Header from '@/components/Header';
import Projects from '@/components/Projects';
import About from '@/components/About';
import WhyUs from '@/components/WhyUs';
import Testimonials from '@/components/Testimonials';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import FloatingActions from '@/components/FloatingActions';
import { HomePage, PageHeading, PropertyDetail } from '@/components/Pages';
import { RouterProvider } from '@/components/Router';
import { useRouter } from '@/lib/router-context';
import { ThemeProvider } from '@/lib/theme-provider';
import { PROJECTS } from '@/data/projects';

function RouteContent() {
  const { path } = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const pathname = path.split('?')[0].replace(/\/+$/, '') || '/';

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), 2200);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const titles: Record<string, string> = {
      '/': 'Varahi Housing & Properties | Chennai',
      '/properties': 'Homes & Properties | Varahi',
      '/about': 'About Varahi | Housing & Properties',
      '/why-varahi': 'Why Varahi | Homes built on trust',
      '/reviews': 'Resident Reviews | Varahi',
      '/contact': 'Contact Varahi | Enquire about a home',
    };
    const propertyName = pathname.startsWith('/properties/')
      ? pathname.split('/').pop()?.replace(/-/g, ' ')
      : undefined;
    document.title = propertyName
      ? `${propertyName.replace(/\b\w/g, (letter) => letter.toUpperCase())} | Varahi`
      : titles[pathname] ?? titles['/'];
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  let content;
  if (pathname === '/') {
    content = <HomePage />;
  } else if (pathname === '/properties') {
    content = (
      <>
        <PageHeading eyebrow="Explore our properties" title="Find the place that feels like home" />
        <Projects />
      </>
    );
  } else if (pathname.startsWith('/properties/')) {
    content = <PropertyDetail projectId={pathname.split('/').pop() ?? ''} />;
  } else if (pathname === '/about') {
    content = (
      <>
        <PageHeading eyebrow="About Varahi" title="A thoughtful approach to finding home" />
        <About />
      </>
    );
  } else if (pathname === '/why-varahi') {
    content = (
      <>
        <PageHeading eyebrow="Why choose Varahi" title="Thoughtful homes, built around you" />
        <WhyUs />
      </>
    );
  } else if (pathname === '/reviews') {
    content = (
      <>
        <PageHeading eyebrow="Homeowner stories" title="The people who make a place home" />
        <Testimonials />
      </>
    );
  } else if (pathname === '/contact') {
    content = (
      <>
        <PageHeading eyebrow="Talk to our team" title="Let's find your next home" />
        <Contact />
      </>
    );
  } else {
    content = (
      <PageHeading
        eyebrow="Page not found"
        title="That address doesn't exist"
        linkTo="/"
        linkLabel="Back to home"
      />
    );
  }

  return (
    <div className="min-h-screen">
      {isLoading && <SiteLoader />}
      <Header />
      <main className="pt-16">{content}</main>
      <Footer />
      <FloatingActions />
    </div>
  );
}

function SiteLoader() {
  const [projectIndex, setProjectIndex] = useState(0);
  const [statusIndex, setStatusIndex] = useState(0);
  const statuses = ['Discovering handpicked homes', 'Mapping prime locations', 'Preparing your address'];

  useEffect(() => {
    const projectTimer = window.setInterval(() => {
      setProjectIndex((current) => (current + 1) % PROJECTS.length);
    }, 750);
    const statusTimer = window.setInterval(() => {
      setStatusIndex((current) => (current + 1) % statuses.length);
    }, 700);

    return () => {
      window.clearInterval(projectTimer);
      window.clearInterval(statusTimer);
    };
  }, [statuses.length]);

  const project = PROJECTS[projectIndex];

  return (
    <div
      role="status"
      aria-label="Loading Varahi properties"
      className="site-loader fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#f8f7f3]"
    >
      <div className="loader-grid absolute inset-0 opacity-[0.65]" />

      <div className="relative z-10 flex w-full max-w-md flex-col items-center px-6">
        <img
          src={`${import.meta.env.BASE_URL}varahi-logo.png`}
          alt=""
          className="loader-logo mb-5 h-16 w-auto object-contain"
        />

        <div className="loader-property relative h-[250px] w-full max-w-[340px] overflow-hidden rounded-[1.75rem] bg-stone-900 shadow-[0_24px_70px_rgba(36,41,65,0.22)]">
          {PROJECTS.map((item, index) => (
            <img
              key={item.id}
              src={item.image}
              alt=""
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
                index === projectIndex ? 'opacity-100' : 'opacity-0'
              }`}
            />
          ))}
          <div className="absolute inset-0 bg-gradient-to-t from-[#171b30]/95 via-[#171b30]/10 to-transparent" />

          <div className="loader-scan absolute left-0 right-0 top-0 h-px bg-white/90" />

          <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
            <div className="mb-2 flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.9)]" />
              <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-white/70">
                {project.status}
              </span>
            </div>
            <p className="font-display text-xl font-semibold">{project.name}</p>
            <p className="mt-1 text-xs tracking-wide text-white/75">{project.location}</p>
          </div>

          <div className="absolute right-4 top-4 rounded-full border border-white/25 bg-white/15 px-3 py-1.5 backdrop-blur-md">
            <span className="text-[10px] font-semibold text-white">{project.type}</span>
          </div>
        </div>

        <div className="mt-7 flex h-5 items-center overflow-hidden">
          <p key={statusIndex} className="loader-status text-[11px] font-bold uppercase tracking-[0.18em] text-brand-800">
            {statuses[statusIndex]}
          </p>
        </div>

        <div className="mt-4 h-[3px] w-[220px] overflow-hidden rounded-full bg-brand-100">
          <div className="loader-progress h-full rounded-full bg-brand-700" />
        </div>

        <div className="mt-3 flex gap-1.5" aria-hidden="true">
          {PROJECTS.map((item, index) => (
            <span
              key={item.id}
              className={`h-1 rounded-full transition-all duration-300 ${
                index === projectIndex ? 'w-5 bg-brand-700' : 'w-1.5 bg-brand-200'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <RouterProvider>
        <RouteContent />
      </RouterProvider>
    </ThemeProvider>
  );
}
