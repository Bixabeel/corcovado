import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, TreePine, CloudSun, Turtle } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { SectionHeading, ProgramCard } from '@/components/ui-custom';
import { programs } from '@/data/siteData';

export function Programs() {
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

  const programDetails = [
    {
      id: 'environmental-education',
      icon: BookOpen,
      color: 'bg-blue-100 text-blue-700',
      features: isSpanish
        ? [
            '60 niños y niñas en grupos ambientales semanales',
            '450 estudiantes reciben educación ambiental',
            '150 estudiantes mensuales en escuelas rurales',
            'Excursiones educativas a parques nacionales',
          ]
        : [
            '60 children in weekly environmental groups',
            '450 students receive environmental education',
            '150 students monthly in rural schools',
            'Educational trips to national parks',
          ],
    },
    {
      id: 'ecosystem-restoration',
      icon: TreePine,
      color: 'bg-green-100 text-green-700',
      features: isSpanish
        ? [
            '4,000 árboles nativos plantados',
            '5 parcelas de monitoreo permanentes',
            '300% aumento en presencia de fauna',
            '13 hectáreas de manglares restauradas',
          ]
        : [
            '4,000 native trees planted',
            '5 permanent monitoring plots',
            '300% increase in wildlife presence',
            '13 hectares of mangroves restored',
          ],
    },
    {
      id: 'climate-solutions',
      icon: CloudSun,
      color: 'bg-amber-100 text-amber-700',
      features: isSpanish
        ? [
            '53 familias en agricultura regenerativa',
            '11 intercambios "Manos Cambiadas"',
            '30+ productores capacitados',
            '10 ganaderos en manejo holístico',
          ]
        : [
            '53 families in regenerative agriculture',
            '11 "Manos Cambiadas" exchanges',
            '30+ producers trained',
            '10 ranchers in holistic management',
          ],
    },
    {
      id: 'sea-turtles',
      icon: Turtle,
      color: 'bg-cyan-100 text-cyan-700',
      features: isSpanish
        ? [
            '10,672 nidos de tortugas protegidos',
            '113,626 crías liberadas al mar',
            'Patrullajes nocturnos en playas',
            'Programa de voluntariado internacional',
          ]
        : [
            '10,672 turtle nests protected',
            '113,626 hatchlings released to sea',
            'Night patrols on beaches',
            'International volunteer program',
          ],
    },
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 bg-forest-900">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://corcovadofoundation.org/wp-content/uploads/2023/12/NS-home-300x300.png"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative container-custom">
          <div className="max-w-3xl">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-olive-400 mb-4 block">
              {isSpanish ? 'Programas' : 'Programs'}
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-medium text-white mb-6">
              {t('programs.page.title') as string}
            </h1>
            <p className="text-lg md:text-xl text-white/80 leading-relaxed">
              {t('programs.page.lead') as string}
            </p>
          </div>
        </div>
      </section>

      {/* Programs Overview */}
      <section className="section-pad bg-background">
        <div className="container-custom">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {programs.map((program) => (
              <div key={program.id} className="reveal">
                <ProgramCard
                  title={isSpanish ? program.titleEs : program.title}
                  description={isSpanish ? program.descriptionEs : program.description}
                  image={program.image}
                  href={isSpanish ? program.hrefEs : program.href}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Program Details */}
      <section className="section-pad bg-sand-50">
        <div className="container-custom">
          <SectionHeading
            title={isSpanish ? 'Detalles de los Programas' : 'Program Details'}
            lead={isSpanish 
              ? 'Cada programa está diseñado para crear un impacto medible y sostenible en la conservación de Costa Rica.'
              : 'Each program is designed to create measurable and sustainable impact on Costa Rica\'s conservation.'}
          />

          <div className="space-y-16">
            {programDetails.map((detail, index) => {
              const program = programs.find((p) => p.id === detail.id);
              if (!program) return null;

              const Icon = detail.icon;
              const isEven = index % 2 === 0;

              return (
                <div
                  key={detail.id}
                  className={`grid lg:grid-cols-2 gap-10 lg:gap-16 items-center reveal`}
                >
                  <div className={isEven ? 'order-1' : 'order-1 lg:order-2'}>
                    <div className={`w-14 h-14 rounded-full ${detail.color} flex items-center justify-center mb-6`}>
                      <Icon className="w-7 h-7" />
                    </div>
                    <h3 className="font-serif text-2xl md:text-3xl font-semibold text-forest-900 mb-4">
                      {isSpanish ? program.titleEs : program.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed mb-6">
                      {isSpanish ? program.descriptionEs : program.description}
                    </p>
                    <ul className="space-y-3 mb-6">
                      {detail.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <span className="w-1.5 h-1.5 rounded-full bg-olive-500 mt-2 flex-shrink-0" />
                          <span className="text-sm text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Link
                      to={isSpanish ? program.hrefEs : program.href}
                      className="btn-primary"
                    >
                      {isSpanish ? 'Conocer más' : 'Learn more'}
                    </Link>
                  </div>
                  <div className={isEven ? 'order-2' : 'order-2 lg:order-1'}>
                    <img
                      src={program.image}
                      alt=""
                      className="w-full rounded-lg shadow-elevated"
                      loading="lazy"
                      width="500"
                      height="500"
                    />
                  </div>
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
              ? '¿Quieres ser parte de nuestros programas?'
              : 'Want to be part of our programs?'}
          </h2>
          <p className="text-forest-300 max-w-2xl mx-auto mb-8">
            {isSpanish
              ? 'Ya sea como voluntario, donante o socio, hay muchas formas de contribuir a la conservación de Costa Rica.'
              : 'Whether as a volunteer, donor, or partner, there are many ways to contribute to Costa Rica\'s conservation.'}
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to={isSpanish ? '/es/voluntariado' : '/volunteering'}
              className="btn-secondary"
            >
              {isSpanish ? 'Ser voluntario' : 'Become a volunteer'}
            </Link>
            <a
              href="https://corcovadofoundation.org/donar/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost text-white border-white/30 hover:bg-white/10"
            >
              {isSpanish ? 'Hacer un donativo' : 'Make a donation'}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
