import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Search } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { siteConfig, navigation } from '@/data/siteData';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const { language, setLanguage, t } = useLanguage();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setActiveDropdown(null);
  }, [location.pathname]);

  const navItems = language === 'en' ? navigation.en : navigation.es;
  const isSpanish = location.pathname.startsWith('/es');

  const handleLanguageToggle = () => {
    const newLang = language === 'en' ? 'es' : 'en';
    setLanguage(newLang);

    const currentPath = location.pathname;
    const newPath = newLang === 'es'
      ? (currentPath === '/' ? '/es' : `/es${currentPath}`)
      : currentPath.replace(/^\/es/, '') || '/';

    window.location.href = newPath;
  };

  const donateHref = 'https://corcovadofoundation.org/donar/';

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/85 backdrop-blur-2xl shadow-[0_10px_30px_rgba(17,37,27,0.08)] border-b border-white/40'
          : 'bg-transparent'
      }`}
    >
      <nav className="container-custom" aria-label="Main navigation">
        <div className="flex h-16 items-center justify-between gap-3 py-2 md:h-20 md:py-3">
          <Link to={isSpanish ? '/es' : '/'} className="flex items-center gap-3" aria-label={siteConfig.name}>
            <img
              src={siteConfig.logo}
              alt=""
              className={`h-10 w-auto md:h-12 ${isScrolled ? 'opacity-100' : 'drop-shadow-[0_6px_14px_rgba(0,0,0,0.35)]'}`}
              width="48"
              height="48"
            />
            <span className={`hidden text-lg font-semibold tracking-tight sm:block ${isScrolled ? 'text-forest-950' : 'text-white'}`}>
              {siteConfig.name}
            </span>
          </Link>

          <div className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => (
              <div
                key={item.href}
                className="relative"
                onMouseEnter={() => item.children && setActiveDropdown(item.label)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link
                  to={item.href}
                  className={`inline-flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium transition-all ${
                    isScrolled
                      ? 'text-forest-800 hover:bg-forest-50 hover:text-forest-950'
                      : 'text-white/92 hover:bg-white/10 hover:text-white'
                  } ${location.pathname === item.href ? 'font-semibold' : ''}`}
                  aria-haspopup={item.children ? 'menu' : undefined}
                  aria-expanded={item.children ? activeDropdown === item.label : undefined}
                >
                  {item.label}
                  {item.children && <ChevronDown className="h-4 w-4" />}
                </Link>

                {item.children && activeDropdown === item.label && (
                  <div className="absolute left-0 top-full mt-3 w-72 overflow-hidden rounded-[24px] border border-forest-100/80 bg-white/96 p-2 shadow-[0_20px_50px_rgba(17,37,27,0.12)] backdrop-blur-xl animate-fade-in">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        to={child.href}
                        className="block rounded-2xl px-4 py-3 text-sm text-forest-800 transition-colors hover:bg-forest-50 hover:text-forest-950"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="flex items-center gap-2 md:gap-3">
            <div className="hidden items-center rounded-full border border-white/30 bg-white/10 p-1 md:flex">
              <button
                onClick={() => language !== 'en' && handleLanguageToggle()}
                className={`rounded-full px-2.5 py-1 text-xs font-semibold transition-colors ${
                  language === 'en'
                    ? isScrolled
                      ? 'bg-forest-100 text-forest-900'
                      : 'bg-white text-forest-900'
                    : isScrolled
                    ? 'text-forest-700 hover:bg-forest-50'
                    : 'text-white/75 hover:text-white'
                }`}
                aria-label="Switch to English"
                aria-pressed={language === 'en'}
              >
                EN
              </button>
              <button
                onClick={() => language !== 'es' && handleLanguageToggle()}
                className={`rounded-full px-2.5 py-1 text-xs font-semibold transition-colors ${
                  language === 'es'
                    ? isScrolled
                      ? 'bg-forest-100 text-forest-900'
                      : 'bg-white text-forest-900'
                    : isScrolled
                    ? 'text-forest-700 hover:bg-forest-50'
                    : 'text-white/75 hover:text-white'
                }`}
                aria-label="Cambiar a Español"
                aria-pressed={language === 'es'}
              >
                ES
              </button>
            </div>

            <a
              href={donateHref}
              target="_blank"
              rel="noopener noreferrer"
              className={`hidden rounded-full px-4 py-2.5 text-sm font-semibold transition-all sm:inline-flex ${
                isScrolled
                  ? 'bg-forest-800 text-white hover:bg-forest-900'
                  : 'bg-white text-forest-900 hover:bg-sand-100'
              }`}
            >
              {t('nav.donate') as string}
            </a>

            <Link
              to={isSpanish ? '/es/noticias' : '/news'}
              className={`hidden rounded-full p-2.5 transition-all lg:inline-flex ${
                isScrolled
                  ? 'text-forest-800 hover:bg-forest-50'
                  : 'text-white hover:bg-white/10'
              }`}
              aria-label={isSpanish ? 'Buscar noticias' : 'Search news'}
            >
              <Search className="h-4 w-4" />
            </Link>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`inline-flex items-center justify-center rounded-full p-2.5 transition-all lg:hidden ${
                isScrolled
                  ? 'text-forest-800 hover:bg-forest-50'
                  : 'text-white hover:bg-white/10'
              }`}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {isOpen && (
          <div id="mobile-menu" className="lg:hidden pb-4">
            <div className="overflow-hidden rounded-[28px] border border-forest-100/80 bg-white/96 p-3 shadow-[0_20px_50px_rgba(17,37,27,0.12)] backdrop-blur-xl animate-fade-in">
              <div className="space-y-1">
                {navItems.map((item) => (
                  <div key={item.href} className="rounded-2xl">
                    <Link
                      to={item.href}
                      className={`flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium transition-colors ${
                        location.pathname === item.href ? 'bg-forest-50 text-forest-950' : 'text-forest-800 hover:bg-forest-50'
                      }`}
                    >
                      {item.label}
                      {item.children && <ChevronDown className="h-4 w-4" />}
                    </Link>
                    {item.children && (
                      <div className="space-y-1 px-2 pb-2">
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            to={child.href}
                            className="block rounded-2xl px-4 py-2.5 text-sm text-forest-600 transition-colors hover:bg-forest-50 hover:text-forest-900"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-4 grid gap-3 border-t border-forest-100 pt-4 sm:grid-cols-2">
                <div className="flex items-center gap-2 rounded-2xl bg-forest-50 px-4 py-3 text-sm font-medium text-forest-800">
                  {language === 'en' ? 'Language' : 'Idioma'}
                  <div className="ml-auto flex items-center gap-1 rounded-full bg-white p-1 shadow-xs">
                    <button onClick={() => language !== 'en' && handleLanguageToggle()} className="rounded-full px-3 py-1 text-xs font-semibold text-forest-900">EN</button>
                    <button onClick={() => language !== 'es' && handleLanguageToggle()} className="rounded-full px-3 py-1 text-xs font-semibold text-forest-900">ES</button>
                  </div>
                </div>
                <a
                  href={donateHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full bg-forest-800 px-4 py-3 text-sm font-semibold text-white"
                >
                  {t('nav.donate') as string}
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
