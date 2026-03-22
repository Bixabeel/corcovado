import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Award, TrendingUp, Users, Star } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { SectionHeading } from '@/components/ui-custom';

export function Sponsors() {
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

  const sponsorLevels = [
    {
      name: isSpanish ? 'Platino' : 'Platinum',
      amount: '$10,000+',
      benefits: isSpanish
        ? [
            'Logo destacado en todos los materiales',
            'Reportes trimestrales de impacto',
            'Visita exclusiva al campo',
            'Mención en comunicados de prensa',
          ]
        : [
            'Featured logo on all materials',
            'Quarterly impact reports',
            'Exclusive field visit',
            'Mention in press releases',
          ],
      icon: Star,
      color: 'bg-slate-100 text-slate-700',
    },
    {
      name: isSpanish ? 'Oro' : 'Gold',
      amount: '$5,000+',
      benefits: isSpanish
        ? [
            'Logo en materiales de comunicación',
            'Reportes semestrales de impacto',
            'Invitación a eventos especiales',
            'Reconocimiento en redes sociales',
          ]
        : [
            'Logo on communication materials',
            'Semi-annual impact reports',
            'Invitation to special events',
            'Social media recognition',
          ],
      icon: Award,
      color: 'bg-amber-100 text-amber-700',
    },
    {
      name: isSpanish ? 'Plata' : 'Silver',
      amount: '$2,000+',
      benefits: isSpanish
        ? [
            'Mención en sitio web',
            'Reporte anual de impacto',
            'Newsletter exclusivo',
            'Agradecimiento público',
          ]
        : [
            'Mention on website',
            'Annual impact report',
            'Exclusive newsletter',
            'Public acknowledgment',
          ],
      icon: TrendingUp,
      color: 'bg-gray-100 text-gray-700',
    },
    {
      name: isSpanish ? 'Bronce' : 'Bronze',
      amount: '$500+',
      benefits: isSpanish
        ? [
            'Mención en sitio web',
            'Agradecimiento en redes sociales',
            'Actualizaciones por correo',
          ]
        : [
            'Mention on website',
            'Social media acknowledgment',
            'Email updates',
          ],
      icon: Users,
      color: 'bg-orange-100 text-orange-700',
    },
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 bg-forest-900">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://corcovadofoundation.org/wp-content/uploads/2019/09/causa2.jpg"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative container-custom">
          <div className="max-w-3xl">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-olive-400 mb-4 block">
              {isSpanish ? 'Patrocinadores' : 'Sponsors'}
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-medium text-white mb-6">
              {t('sponsors.page.title') as string}
            </h1>
            <p className="text-lg md:text-xl text-white/80 leading-relaxed">
              {t('sponsors.page.lead') as string}
            </p>
          </div>
        </div>
      </section>

      {/* Sponsor Levels */}
      <section className="section-pad bg-background">
        <div className="container-custom">
          <SectionHeading
            title={isSpanish ? 'Niveles de Patrocinio' : 'Sponsorship Levels'}
            lead={isSpanish
              ? 'Ofrecemos diferentes niveles de patrocinio para adaptarnos a las necesidades de tu organización.'
              : 'We offer different sponsorship levels to fit your organization\'s needs.'}
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {sponsorLevels.map((level, index) => {
              const Icon = level.icon;
              return (
                <article key={index} className="bg-white rounded-lg p-6 md:p-8 shadow-card reveal hover:shadow-elevated transition-shadow">
                  <div className={`w-14 h-14 rounded-full ${level.color} flex items-center justify-center mb-4`}>
                    <Icon className="w-7 h-7" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-forest-900 mb-1">
                    {level.name}
                  </h3>
                  <p className="text-2xl font-serif font-semibold text-olive-600 mb-4">
                    {level.amount}
                  </p>
                  <ul className="space-y-2">
                    {level.benefits.map((benefit, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="w-1 h-1 rounded-full bg-olive-500 mt-2 flex-shrink-0" />
                        <span className="text-sm text-muted-foreground">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Sponsor */}
      <section className="section-pad bg-sand-50">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div className="reveal">
              <img
                src="https://corcovadofoundation.org/wp-content/uploads/2023/12/ER-home-300x300.png"
                alt=""
                className="w-full rounded-lg shadow-elevated"
                loading="lazy"
                width="500"
                height="500"
              />
            </div>
            <div className="reveal">
              <span className="eyebrow">
                {isSpanish ? '¿Por qué Patrocinarnos?' : 'Why Sponsor Us?'}
              </span>
              <h2 className="text-3xl md:text-4xl font-serif font-medium text-forest-900 mb-6">
                {isSpanish
                  ? 'Tu apoyo marca la diferencia'
                  : 'Your support makes a difference'}
              </h2>
              <div className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  {isSpanish
                    ? 'Al patrocinar la Fundación Corcovado, tu empresa no solo contribuye a la conservación de uno de los ecosistemas más importantes del planeta, sino que también demuestra su compromiso con la sostenibilidad y la responsabilidad social corporativa.'
                    : 'By sponsoring the Corcovado Foundation, your company not only contributes to the conservation of one of the planet\'s most important ecosystems, but also demonstrates its commitment to sustainability and corporate social responsibility.'}
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  {isSpanish
                    ? 'Nuestros patrocinadores reciben visibilidad internacional y acceso exclusivo a reportes de impacto que pueden compartir con sus stakeholders.'
                    : 'Our sponsors receive international visibility and exclusive access to impact reports that they can share with their stakeholders.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-pad bg-forest-900">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-medium text-white mb-6">
            {isSpanish 
              ? '¿Listo para convertirte en patrocinador?'
              : 'Ready to become a sponsor?'}
          </h2>
          <p className="text-forest-300 max-w-2xl mx-auto mb-8">
            {isSpanish
              ? 'Contáctanos para discutir cómo podemos crear una asociación mutuamente beneficiosa.'
              : 'Contact us to discuss how we can create a mutually beneficial partnership.'}
          </p>
          <Link
            to={isSpanish ? '/es/contacto' : '/contact'}
            className="btn-secondary"
          >
            {t('sponsors.cta') as string}
          </Link>
        </div>
      </section>
    </>
  );
}
