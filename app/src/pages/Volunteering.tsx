import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, DollarSign, CheckCircle, Users, Clock, MapPin } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { SectionHeading, VolunteerCard } from '@/components/ui-custom';
import { volunteerPrograms } from '@/data/siteData';

export function Volunteering() {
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

  const requirements = isSpanish
    ? [
        'Mayor de 18 años (menores con acompañante adulto)',
        'Buena condición física para trabajo de campo',
        'Interés genuino en la conservación',
        'Disposición para trabajar en equipo',
        'Seguro de viaje vigente',
        'Vacunas recomendadas para Costa Rica',
      ]
    : [
        'Over 18 years old (minors with adult companion)',
        'Good physical condition for field work',
        'Genuine interest in conservation',
        'Willingness to work in a team',
        'Valid travel insurance',
        'Recommended vaccines for Costa Rica',
      ];

  const costs = isSpanish
    ? [
        { item: 'Inscripción', cost: '$200 - $400' },
        { item: 'Alojamiento', cost: '$25/noche' },
        { item: 'Alimentación', cost: 'Incluida' },
        { item: 'Transporte local', cost: 'Variable' },
      ]
    : [
        { item: 'Registration', cost: '$200 - $400' },
        { item: 'Accommodation', cost: '$25/night' },
        { item: 'Meals', cost: 'Included' },
        { item: 'Local transport', cost: 'Variable' },
      ];

  const dates = isSpanish
    ? [
        { period: 'Temporada alta', months: 'Julio - Diciembre' },
        { period: 'Temporada baja', months: 'Enero - Junio' },
        { period: 'Mínimo de estadía', months: '2 semanas' },
        { period: 'Máximo de estadía', months: '3 meses' },
      ]
    : [
        { period: 'High season', months: 'July - December' },
        { period: 'Low season', months: 'January - June' },
        { period: 'Minimum stay', months: '2 weeks' },
        { period: 'Maximum stay', months: '3 months' },
      ];

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 bg-forest-900">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://corcovadofoundation.org/wp-content/themes/bootstrap-4/assets/imgs/tortugas.png"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative container-custom">
          <div className="max-w-3xl">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-olive-400 mb-4 block">
              {isSpanish ? 'Voluntariado' : 'Volunteering'}
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-medium text-white mb-6">
              {t('volunteer.page.title') as string}
            </h1>
            <p className="text-lg md:text-xl text-white/80 leading-relaxed">
              {t('volunteer.page.lead') as string}
            </p>
          </div>
        </div>
      </section>

      {/* Programs */}
      <section className="section-pad bg-background">
        <div className="container-custom">
          <SectionHeading
            title={isSpanish ? 'Nuestros Programas de Voluntariado' : 'Our Volunteer Programs'}
            lead={isSpanish
              ? 'Ofrecemos diferentes oportunidades para que te involucres directamente en la conservación.'
              : 'We offer different opportunities for you to get directly involved in conservation.'}
          />

          <div className="grid md:grid-cols-3 gap-6 md:gap-8">
            {volunteerPrograms.map((program, index) => (
              <div key={program.id} className="reveal">
                <VolunteerCard
                  number={`0${index + 1}`}
                  title={isSpanish ? program.titleEs : program.title}
                  description={isSpanish ? program.descriptionEs : program.description}
                  href={isSpanish ? program.hrefEs : program.href}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Info Grid */}
      <section className="section-pad bg-sand-50">
        <div className="container-custom">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Requirements */}
            <div className="bg-white rounded-lg p-6 md:p-8 shadow-card reveal">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-forest-100 flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-forest-700" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-forest-900">
                  {t('volunteer.requirements.title') as string}
                </h3>
              </div>
              <ul className="space-y-3">
                {requirements.map((req, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-olive-500 mt-2 flex-shrink-0" />
                    <span className="text-sm text-muted-foreground">{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Costs */}
            <div className="bg-white rounded-lg p-6 md:p-8 shadow-card reveal">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-olive-100 flex items-center justify-center">
                  <DollarSign className="w-5 h-5 text-olive-700" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-forest-900">
                  {t('volunteer.costs.title') as string}
                </h3>
              </div>
              <div className="space-y-3">
                {costs.map((cost, idx) => (
                  <div key={idx} className="flex items-center justify-between border-b border-sand-100 pb-2">
                    <span className="text-sm text-muted-foreground">{cost.item}</span>
                    <span className="text-sm font-medium text-forest-800">{cost.cost}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Dates */}
            <div className="bg-white rounded-lg p-6 md:p-8 shadow-card reveal">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-sand-200 flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-earth-700" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-forest-900">
                  {t('volunteer.dates.title') as string}
                </h3>
              </div>
              <div className="space-y-3">
                {dates.map((date, idx) => (
                  <div key={idx} className="flex items-center justify-between border-b border-sand-100 pb-2">
                    <span className="text-sm text-muted-foreground">{date.period}</span>
                    <span className="text-sm font-medium text-forest-800">{date.months}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What to Expect */}
      <section className="section-pad bg-background">
        <div className="container-custom">
          <SectionHeading
            title={isSpanish ? '¿Qué esperar?' : 'What to Expect?'}
            lead={isSpanish
              ? 'Una experiencia transformadora trabajando en uno de los lugares más biodiversos del planeta.'
              : 'A transformative experience working in one of the most biodiverse places on the planet.'}
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Users,
                title: isSpanish ? 'Trabajo en Equipo' : 'Team Work',
                desc: isSpanish 
                  ? 'Colaborarás con voluntarios de todo el mundo y personal local experimentado.'
                  : 'You will collaborate with volunteers from around the world and experienced local staff.',
              },
              {
                icon: Clock,
                title: isSpanish ? 'Horarios Flexibles' : 'Flexible Hours',
                desc: isSpanish
                  ? 'Los horarios varían según el programa, con tiempo libre para explorar la región.'
                  : 'Schedules vary by program, with free time to explore the region.',
              },
              {
                icon: MapPin,
                title: isSpanish ? 'Ubicación Única' : 'Unique Location',
                desc: isSpanish
                  ? 'La Península de Osa alberga el 2.5% de la biodiversidad mundial.'
                  : 'The Osa Peninsula is home to 2.5% of the world\'s biodiversity.',
              },
              {
                icon: CheckCircle,
                title: isSpanish ? 'Certificación' : 'Certification',
                desc: isSpanish
                  ? 'Recibirás un certificado de participación al completar tu voluntariado.'
                  : 'You will receive a participation certificate upon completing your volunteer work.',
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="text-center reveal">
                  <div className="w-14 h-14 rounded-full bg-forest-100 flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-7 h-7 text-forest-700" />
                  </div>
                  <h4 className="font-serif text-lg font-semibold text-forest-900 mb-2">{item.title}</h4>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-pad bg-forest-900">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-medium text-white mb-6">
            {isSpanish 
              ? '¿Listo para ser voluntario?'
              : 'Ready to become a volunteer?'}
          </h2>
          <p className="text-forest-300 max-w-2xl mx-auto mb-8">
            {isSpanish
              ? 'Contáctanos para obtener más información sobre nuestros programas de voluntariado y comenzar tu aplicación.'
              : 'Contact us for more information about our volunteer programs and to start your application.'}
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to={isSpanish ? '/es/contacto' : '/contact'}
              className="btn-secondary"
            >
              {isSpanish ? 'Contactarnos' : 'Contact us'}
            </Link>
            <a
              href="https://corcovadofoundation.org/donar/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost text-white border-white/30 hover:bg-white/10"
            >
              {isSpanish ? 'Apoyar con una donación' : 'Support with a donation'}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
