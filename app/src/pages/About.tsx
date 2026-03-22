import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Target, Eye, Users, Leaf } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { aboutContent } from '@/data/siteData';

export function About() {
  const { language, t } = useLanguage();
  const isSpanish = language === 'es';

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    document.querySelectorAll('.reveal').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 bg-forest-900">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://corcovadofoundation.org/wp-content/uploads/2019/09/causa1.jpg"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative container-custom">
          <div className="max-w-3xl">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-olive-400 mb-4 block">
              {isSpanish ? 'La Fundación' : 'The Foundation'}
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-medium text-white mb-6">
              {t('about.page.title') as string}
            </h1>
            <p className="text-lg md:text-xl text-white/80 leading-relaxed">
              {t('about.page.lead') as string}
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-pad bg-background">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-10 lg:gap-16">
            {/* Mission */}
            <div className="reveal">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-forest-100 flex items-center justify-center">
                  <Target className="w-6 h-6 text-forest-700" />
                </div>
                <h2 className="font-serif text-2xl md:text-3xl font-semibold text-forest-900">
                  {t('about.mission.title') as string}
                </h2>
              </div>
              <p className="text-muted-foreground leading-relaxed text-lg">
                {isSpanish ? aboutContent.missionEs : aboutContent.mission}
              </p>
            </div>

            {/* Vision */}
            <div className="reveal">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-olive-100 flex items-center justify-center">
                  <Eye className="w-6 h-6 text-olive-700" />
                </div>
                <h2 className="font-serif text-2xl md:text-3xl font-semibold text-forest-900">
                  {t('about.vision.title') as string}
                </h2>
              </div>
              <p className="text-muted-foreground leading-relaxed text-lg">
                {isSpanish ? aboutContent.visionEs : aboutContent.vision}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Who We Are */}
      <section className="section-pad bg-sand-50">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div className="reveal">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-sand-200 flex items-center justify-center">
                  <Users className="w-6 h-6 text-earth-700" />
                </div>
                <h2 className="font-serif text-2xl md:text-3xl font-semibold text-forest-900">
                  {t('about.who.title') as string}
                </h2>
              </div>
              <p className="text-muted-foreground leading-relaxed text-lg mb-6">
                {isSpanish ? aboutContent.whoWeAreEs : aboutContent.whoWeAre}
              </p>
              <Link
                to={isSpanish ? '/es/voluntariado' : '/volunteering'}
                className="btn-primary"
              >
                {isSpanish ? 'Únete a nosotros' : 'Join us'}
              </Link>
            </div>
            <div className="reveal">
              <img
                src="https://corcovadofoundation.org/wp-content/uploads/2023/12/ED-home-300x300.png"
                alt=""
                className="w-full rounded-lg shadow-elevated"
                loading="lazy"
                width="500"
                height="500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section className="section-pad bg-background">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div className="order-2 lg:order-1 reveal">
              <img
                src="https://corcovadofoundation.org/wp-content/uploads/2023/12/ER-home-300x300.png"
                alt=""
                className="w-full rounded-lg shadow-elevated"
                loading="lazy"
                width="500"
                height="500"
              />
            </div>
            <div className="order-1 lg:order-2 reveal">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-forest-100 flex items-center justify-center">
                  <Leaf className="w-6 h-6 text-forest-700" />
                </div>
                <h2 className="font-serif text-2xl md:text-3xl font-semibold text-forest-900">
                  {t('about.what.title') as string}
                </h2>
              </div>
              <p className="text-muted-foreground leading-relaxed text-lg mb-6">
                {isSpanish ? aboutContent.whatWeDoEs : aboutContent.whatWeDo}
              </p>
              <Link
                to={isSpanish ? '/es/programas' : '/programs'}
                className="btn-primary"
              >
                {isSpanish ? 'Ver nuestros programas' : 'See our programs'}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Our Focus */}
      <section className="section-pad bg-forest-900">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-olive-400 mb-4 block">
              {isSpanish ? 'Enfoque' : 'Focus'}
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-medium text-white mb-6">
              {isSpanish ? 'Nuestro enfoque es local, pero nuestro impacto es global' : 'Our focus is local, but our impact is global'}
            </h2>
            <p className="text-forest-300 text-lg leading-relaxed mb-8">
              {isSpanish 
                ? 'Trabajamos en la Península de Osa, una de las regiones con mayor biodiversidad del planeta, pero nuestro modelo de conservación comunitaria sirve de inspiración para proyectos en todo el mundo.'
                : 'We work in the Osa Peninsula, one of the most biodiverse regions on the planet, but our community-based conservation model serves as inspiration for projects worldwide.'}
            </p>
            <Link
              to={isSpanish ? '/es/impacto' : '/impact'}
              className="btn-secondary"
            >
              {isSpanish ? 'Ver nuestro impacto' : 'See our impact'}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
