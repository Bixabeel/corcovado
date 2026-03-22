import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Handshake, Globe, Heart, Leaf } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { SectionHeading } from '@/components/ui-custom';

export function Allies() {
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

  const allies = [
    {
      name: 'GlobalGiving',
      description: isSpanish
        ? 'Plataforma global de crowdfunding que nos conecta con donantes de todo el mundo.'
        : 'Global crowdfunding platform that connects us with donors worldwide.',
      icon: Globe,
      color: 'bg-blue-100 text-blue-700',
    },
    {
      name: 'Amigos of Costa Rica',
      description: isSpanish
        ? 'Organización que facilita donaciones deducibles de impuestos en Estados Unidos.'
        : 'Organization that facilitates tax-deductible donations in the United States.',
      icon: Heart,
      color: 'bg-red-100 text-red-700',
    },
    {
      name: 'International Conservation Fund of Canada',
      description: isSpanish
        ? 'Socio canadiense dedicado a la conservación de la biodiversidad a nivel mundial.'
        : 'Canadian partner dedicated to biodiversity conservation worldwide.',
      icon: Leaf,
      color: 'bg-green-100 text-green-700',
    },
    {
      name: 'SINAC',
      description: isSpanish
        ? 'Sistema Nacional de Áreas de Conservación de Costa Rica.'
        : 'National System of Conservation Areas of Costa Rica.',
      icon: Handshake,
      color: 'bg-amber-100 text-amber-700',
    },
  ];

  const benefits = isSpanish
    ? [
        'Visibilidad en nuestras plataformas digitales',
        'Reportes de impacto periódicos',
        'Participación en eventos exclusivos',
        'Oportunidades de voluntariado corporativo',
        'Reconocimiento en materiales de comunicación',
      ]
    : [
        'Visibility on our digital platforms',
        'Periodic impact reports',
        'Participation in exclusive events',
        'Corporate volunteering opportunities',
        'Recognition in communication materials',
      ];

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
              {isSpanish ? 'Aliados' : 'Allies'}
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-medium text-white mb-6">
              {t('allies.page.title') as string}
            </h1>
            <p className="text-lg md:text-xl text-white/80 leading-relaxed">
              {t('allies.page.lead') as string}
            </p>
          </div>
        </div>
      </section>

      {/* Allies Grid */}
      <section className="section-pad bg-background">
        <div className="container-custom">
          <SectionHeading
            title={isSpanish ? 'Nuestros Aliados Estratégicos' : 'Our Strategic Allies'}
            lead={isSpanish
              ? 'Organizaciones que comparten nuestra visión y nos apoyan en nuestra misión de conservación.'
              : 'Organizations that share our vision and support us in our conservation mission.'}
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {allies.map((ally, index) => {
              const Icon = ally.icon;
              return (
                <article key={index} className="bg-white rounded-lg p-6 md:p-8 shadow-card text-center reveal hover:shadow-elevated transition-shadow">
                  <div className={`w-16 h-16 rounded-full ${ally.color} flex items-center justify-center mx-auto mb-4`}>
                    <Icon className="w-8 h-8" />
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-forest-900 mb-2">
                    {ally.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {ally.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Become an Ally */}
      <section className="section-pad bg-sand-50">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div className="reveal">
              <span className="eyebrow">
                {isSpanish ? 'Conviértete en Aliado' : 'Become an Ally'}
              </span>
              <h2 className="text-3xl md:text-4xl font-serif font-medium text-forest-900 mb-6">
                {isSpanish
                  ? 'Únete a nuestra red de aliados estratégicos'
                  : 'Join our network of strategic allies'}
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                {isSpanish
                  ? 'Como aliado de la Fundación Corcovado, tu organización será parte de un movimiento global por la conservación de la biodiversidad en Costa Rica.'
                  : 'As an ally of the Corcovado Foundation, your organization will be part of a global movement for biodiversity conservation in Costa Rica.'}
              </p>
              <ul className="space-y-3 mb-8">
                {benefits.map((benefit, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-olive-500 mt-2 flex-shrink-0" />
                    <span className="text-sm text-muted-foreground">{benefit}</span>
                  </li>
                ))}
              </ul>
              <Link
                to={isSpanish ? '/es/contacto' : '/contact'}
                className="btn-primary"
              >
                {isSpanish ? 'Conviértete en aliado' : 'Become an ally'}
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

      {/* CTA */}
      <section className="section-pad bg-forest-900">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-medium text-white mb-6">
            {isSpanish 
              ? '¿Interesado en ser nuestro aliado?'
              : 'Interested in becoming our ally?'}
          </h2>
          <p className="text-forest-300 max-w-2xl mx-auto mb-8">
            {isSpanish
              ? 'Contáctanos para discutir cómo podemos trabajar juntos por la conservación de Costa Rica.'
              : 'Contact us to discuss how we can work together for Costa Rica\'s conservation.'}
          </p>
          <Link
            to={isSpanish ? '/es/contacto' : '/contact'}
            className="btn-secondary"
          >
            {isSpanish ? 'Contactarnos' : 'Contact us'}
          </Link>
        </div>
      </section>
    </>
  );
}
