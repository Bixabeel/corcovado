import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Calendar as CalendarIcon, Users, Sun, CloudRain, Umbrella } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { SectionHeading } from '@/components/ui-custom';

export function Calendar() {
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

    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const hasEvents = false;

  return (
    <>
      <section className="relative overflow-hidden bg-forest-950 pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://corcovadofoundation.org/wp-content/uploads/2019/09/causa4.jpg"
            alt=""
            className="h-full w-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(7,15,11,.85),rgba(7,15,11,.55),rgba(7,15,11,.25))]" />
        <div className="relative container-custom">
          <div className="max-w-3xl text-white">
            <span className="eyebrow !text-olive-300">{isSpanish ? 'Calendario' : 'Calendar'}</span>
            <h1 className="mb-6 text-4xl font-semibold md:text-5xl lg:text-6xl text-balance">
              {t('calendar.page.title') as string}
            </h1>
            <p className="max-w-2xl text-lg leading-relaxed text-white/80 md:text-xl">
              {t('calendar.page.lead') as string}
            </p>
          </div>
        </div>
      </section>

      <section className="section-pad bg-background">
        <div className="container-custom">
          {!hasEvents ? (
            <div className="empty-state reveal">
              <div className="empty-state-icon">
                <CalendarIcon className="mx-auto h-16 w-16 text-forest-300" />
              </div>
              <h3 className="mb-3 text-xl font-semibold text-forest-900">
                {t('calendar.empty') as string}
              </h3>
              <p className="mx-auto mb-8 max-w-md text-muted-foreground">
                {isSpanish
                  ? 'Mientras tanto, explora nuestras oportunidades de voluntariado o suscríbete para recibir notificaciones sobre próximos eventos.'
                  : 'In the meantime, explore our volunteering opportunities or subscribe to receive notifications about upcoming events.'}
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link to={isSpanish ? '/es/voluntariado' : '/volunteering'} className="btn-primary">
                  <Users className="mr-2 h-4 w-4" />
                  {isSpanish ? 'Ver voluntariado' : 'View volunteering'}
                </Link>
                <Link to={isSpanish ? '/es/noticias' : '/news'} className="btn-ghost">
                  {isSpanish ? 'Ver noticias' : 'View news'}
                </Link>
              </div>
            </div>
          ) : (
            <div className="space-y-8">{/* Events would go here */}</div>
          )}
        </div>
      </section>

      <section className="section-pad bg-sand-50">
        <div className="container-custom">
          <SectionHeading
            eyebrow={isSpanish ? 'Temporadas de conservación' : 'Conservation seasons'}
            title={isSpanish ? 'El trabajo cambia con la estación, pero nunca se detiene' : 'The work changes with the season, but the mission does not stop'}
            lead={isSpanish ? 'Conoce los ritmos del territorio para planear mejor visitas, voluntariado y trabajo de campo.' : 'Understand the rhythms of the territory to plan visits, volunteering, and fieldwork more effectively.'}
          />

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              { months: isSpanish ? 'Ene - Mar' : 'Jan - Mar', title: isSpanish ? 'Estación seca' : 'Dry season', desc: isSpanish ? 'Ideal para trabajo de campo, restauración y visitas educativas.' : 'Ideal for field work, restoration, and educational visits.', icon: Sun },
              { months: isSpanish ? 'Abr - Jun' : 'Apr - Jun', title: isSpanish ? 'Transición' : 'Transition', desc: isSpanish ? 'Comienzan las lluvias y crece la actividad comunitaria.' : 'The rains begin and community activity starts to build.', icon: CloudRain },
              { months: isSpanish ? 'Jul - Sep' : 'Jul - Sep', title: isSpanish ? 'Lluvias' : 'Rainy season', desc: isSpanish ? 'Pico de anidación y monitoreo intensivo de nidos.' : 'Peak nesting and intensive nest monitoring.', icon: Umbrella },
              { months: isSpanish ? 'Oct - Dic' : 'Oct - Dec', title: isSpanish ? 'Alta actividad' : 'High activity', desc: isSpanish ? 'Mayor participación de voluntariado y liberaciones de crías.' : 'Higher volunteer participation and hatchling releases.', icon: Users },
            ].map((season) => {
              const Icon = season.icon;
              return (
                <article key={season.months} className="glass-card p-6 reveal">
                  <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.2em] text-olive-600">{season.months}</span>
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-forest-100 text-forest-800">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h4 className="mb-2 text-lg font-semibold text-forest-950">{season.title}</h4>
                  <p className="text-sm leading-relaxed text-muted-foreground">{season.desc}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
