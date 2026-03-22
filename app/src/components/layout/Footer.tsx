import { Link } from 'react-router-dom';
import { Facebook, Instagram, Linkedin, Youtube, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { siteConfig } from '@/data/siteData';

export function Footer() {
  const { language, t } = useLanguage();
  const isSpanish = language === 'es';

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const exploreLinks = [
    { label: t('nav.about'), href: isSpanish ? '/es/nosotros' : '/about' },
    { label: t('nav.programs'), href: isSpanish ? '/es/programas' : '/programs' },
    { label: t('nav.impact'), href: isSpanish ? '/es/impacto' : '/impact' },
    { label: t('nav.volunteering'), href: isSpanish ? '/es/voluntariado' : '/volunteering' },
    { label: t('nav.contact'), href: isSpanish ? '/es/contacto' : '/contact' },
  ];

  const getInvolvedLinks = [
    { label: t('nav.volunteering'), href: isSpanish ? '/es/voluntariado' : '/volunteering' },
    { label: t('nav.sponsors'), href: isSpanish ? '/es/patrocinadores' : '/sponsors' },
    { label: t('nav.allies'), href: isSpanish ? '/es/aliados' : '/allies' },
  ];

  const donateLinks = [
    { label: t('nav.donate'), href: 'https://corcovadofoundation.org/donar/' },
    { label: 'GlobalGiving', href: 'https://www.globalgiving.org/projects/corcovado-national-park-rescue-project/' },
    { label: 'DonorPerfect', href: 'https://interland3.donorperfect.net/weblink/weblink.aspx?name=E920170QE&id=48' },
  ];

  return (
    <footer className="relative overflow-hidden bg-forest-950 text-white">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(188,213,188,0.45),_transparent_25%),radial-gradient(circle_at_bottom_right,_rgba(217,195,161,0.35),_transparent_22%)]" />
      </div>

      <div className="container-custom relative py-16 md:py-20">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr_1fr_1fr] lg:gap-12">
          <div>
            <Link to={isSpanish ? '/es' : '/'} className="mb-6 inline-flex items-center gap-3">
              <img
                src={siteConfig.logoBorder}
                alt={siteConfig.name}
                className="h-16 w-auto"
                width="64"
                height="64"
              />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-forest-200">
              {t('footer.tagline') as string}
            </p>

            <div className="mt-6 flex items-center gap-3">
              {[
                { icon: Facebook, href: siteConfig.social.facebook, label: 'Facebook' },
                { icon: Instagram, href: siteConfig.social.instagram, label: 'Instagram' },
                { icon: Linkedin, href: siteConfig.social.linkedin, label: 'LinkedIn' },
                { icon: Youtube, href: siteConfig.social.youtube, label: 'YouTube' },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-forest-200 transition-all hover:-translate-y-0.5 hover:bg-white/10 hover:text-white"
                  aria-label={label}
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-6 text-lg font-semibold">{t('footer.explore') as string}</h3>
            <ul className="space-y-3">
              {exploreLinks.map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="text-sm text-forest-200 transition-colors hover:text-white">
                    {link.label as string}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-6 text-lg font-semibold">{isSpanish ? 'Involúcrate' : 'Get involved'}</h3>
            <ul className="space-y-3">
              {getInvolvedLinks.map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="text-sm text-forest-200 transition-colors hover:text-white">
                    {link.label as string}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-6 text-lg font-semibold">{t('footer.donate') as string}</h3>
            <ul className="space-y-3">
              {donateLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm text-forest-200 transition-colors hover:text-white"
                  >
                    {link.label}
                    {link.href.startsWith('http') && <ArrowUpRight className="h-3.5 w-3.5" />}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-custom py-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-forest-300">{t('footer.copyright') as string}</p>
            <button onClick={scrollToTop} className="inline-flex items-center gap-2 text-sm text-forest-200 hover:text-white" aria-label={t('footer.backToTop') as string}>
              {t('footer.backToTop') as string}
              <ArrowUpRight className="h-4 w-4 rotate-[-45deg]" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
