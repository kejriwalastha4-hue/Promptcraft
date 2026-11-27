import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { WandSparkles, Menu, X } from 'lucide-react';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHomeSection, setActiveHomeSection] = useState<'hero' | 'generator'>('hero');
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (location.pathname !== '/') return;

    const handleScroll = () => {
      const genEl = document.getElementById('generator');
      if (!genEl) return;
      const rect = genEl.getBoundingClientRect();
      if (rect.top <= 160 && rect.bottom >= 140) {
        setActiveHomeSection('generator');
      } else if (rect.top > 160) {
        setActiveHomeSection('hero');
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  const scrollToElement = (id: string) => {
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate(`/#${id}`);
      window.setTimeout(() => {
        const el = document.getElementById(id);
        el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
    } else {
      const el = document.getElementById(id);
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleHomeClick = () => {
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const hero = document.getElementById('hero');
      if (hero) {
        hero.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  const handleRouteClick = (path: string) => {
    setMobileOpen(false);
    navigate(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navItems = [
    {
      label: 'Home',
      active: location.pathname === '/' && activeHomeSection === 'hero',
      onClick: handleHomeClick,
    },
    {
      label: 'Prompt Generator',
      active: location.pathname === '/' && activeHomeSection === 'generator',
      onClick: () => scrollToElement('generator'),
    },
    {
      label: 'Prompt Lab',
      active: location.pathname === '/lab',
      onClick: () => handleRouteClick('/lab'),
    },
    {
      label: 'Templates',
      active: location.pathname === '/templates',
      onClick: () => handleRouteClick('/templates'),
    },
    {
      label: 'Prompt History',
      active: location.pathname === '/history',
      onClick: () => handleRouteClick('/history'),
    },
    {
      label: 'About',
      active: location.pathname === '/about',
      onClick: () => handleRouteClick('/about'),
    },
  ];

  return (
    <header className="sticky top-0 z-40 h-16 border-b border-slate-400/15 bg-[#080B18]/85 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Brand wordmark */}
        <button
          type="button"
          onClick={handleHomeClick}
          className="flex items-center gap-2.5 text-lg font-bold tracking-tight text-[#F8FAFC] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7] rounded-lg px-1 py-1"
        >
          <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-[#7C3AED] to-[#6366F1] shadow-md shadow-[#7C3AED]/25">
            <WandSparkles className="w-4 h-4 text-white" />
          </span>
          <span>PromptCraft</span>
        </button>

        {/* Zone 2: Clean navigation links */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6">
          {navItems.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={item.onClick}
              className={`relative py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7] rounded ${
                item.active
                  ? 'text-[#F8FAFC]'
                  : 'text-[#A5B4D4] hover:text-[#F8FAFC]'
              }`}
            >
              {item.label}
              {item.active && (
                <motion.span
                  layoutId="navbar-active-underline"
                  transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-[#7C3AED] via-[#A855F7] to-[#6366F1]"
                />
              )}
            </button>
          ))}
        </nav>

        {/* Zone 3: Primary CTA + mobile toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => scrollToElement('generator')}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white rounded-lg bg-gradient-to-r from-[#7C3AED] to-[#6366F1] hover:from-[#8B5CF6] hover:to-[#6366F1] shadow-lg shadow-[#7C3AED]/25 transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7]"
          >
            Start Creating
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-400/15 bg-[#10152A] text-[#F8FAFC] hover:bg-[#151B35] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden border-b border-slate-400/15 bg-[#10152A]/95 backdrop-blur-xl px-4 py-4 shadow-2xl"
          >
            <div className="flex flex-col gap-1.5">
              {navItems.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={item.onClick}
                  className={`w-full text-left px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    item.active
                      ? 'bg-[#7C3AED]/20 text-white border border-[#A855F7]/30'
                      : 'text-[#A5B4D4] hover:text-white hover:bg-[#151B35]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => scrollToElement('generator')}
                className="mt-2 w-full py-3 px-4 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-[#7C3AED] to-[#6366F1] shadow-lg shadow-[#7C3AED]/25"
              >
                Start Creating
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
