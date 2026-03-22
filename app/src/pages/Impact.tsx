import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { TreePine, CloudSun, BookOpen, Turtle, TrendingUp, Users, Globe } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { SectionHeading, StatCard } from '@/components/ui-custom';
import { impactData, stats } from '@/data/siteData';

export function Impact() {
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

  const impactAreas = [
    {
      id: 'restoration',
      icon: TreePine,
      title: t('impact.restoration.title'),
      color: 'bg-green-100 text-green-700',
      stats: [
        { value: impactData.restoration.treesPlanted, label: isSpanish ? 'árboles nativos plantados' : 'native trees planted' },
        { value: impactData.restoration.monitoringPlots, label: isSpanish ? 'parcelas de monitoreo' : 'monitoring plots' },
        { value: impactData.restoration.mangroveHectares, label: isSpanish ? 'hectáreas de manglares' : 'hectares of mangroves' },
      ],
    },
    {
      id: 'climate',
      icon: CloudSun,
      title: t('impact.climate.title'),
      color: 'bg-amber-100 text-amber-700',
      stats: [
        { value: impactData.climate.familiesDrake, label: isSpanish ? 'familias en agricultura regenerativa' : 'families in regenerative agriculture' },
        { value: impactData.climate.producersTrained, label: isSpanish ? 'productores capacitados' : 'producers trained' },
        { value: impactData.climate.cattleRanchers, label: isSpanish ? 'ganaderos en manejo holístico' : 'ranchers in holistic management' },
      ],
    },
    {
      id: 'education',
      icon: BookOpen,
      title: t('impact.education.title'),
      color: 'bg-blue-100 text-blue-700',
      stats: [
        { value: impactData.education.childrenTotal, label: isSpanish ? 'niños en programas de educación' : 'children in education programs' },
        { value: impactData.education.studentsMonthly, label: isSpanish ? 'estudiantes mensuales' : 'monthly students' },
        { value: impactData.education.childrenInGroups, label: isSpanish ? 'niños en grupos ambientales' : 'children in environmental groups' },
      ],
    },
    {
      id: 'turtles',
      icon: Turtle,
      title: t('impact.turtles.title'),
      color: 'bg-cyan-100 text-cyan-700',
      stats: [
        { value: impactData.turtles.nestsProtected, label: isSpanish ? 'nidos protegidos' : 'nests protected' },
        { value: impactData.turtles.hatchlingsReleased, label: isSpanish ? 'crías liberadas' : 'hatchlings released' },
        { value: impactData.turtles.sinceYear, label: isSpanish ? 'desde el año' : 'since year', prefix: '' },
      ],
    },
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 bg-forest-900">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://corcovadofoundation.org/wp-content/uploads/2022/08/Mask-General.png"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative container-custom">
          <div className="max-w-3xl">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-olive-400 mb-4 block">
              {isSpanish ? 'Impacto' : 'Impact'}
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-medium text-white mb-6">
              {t('impact.page.title') as string}
            </h1>
            <p className="text-lg md:text-xl text-white/80 leading-relaxed">
              {t('impact.page.lead') as string}
            </p>
          </div>
        </div>
      </section>

      {/* Key Stats */}
      <section className="section-pad bg-background">
        <div className="container-custom">
          <SectionHeading
            title={isSpanish ? 'Cifras Clave' : 'Key Numbers'}
            lead={isSpanish 
              ? 'Nuestro trabajo genera resultados medibles que comunidades, donantes y socios pueden verificar.'
              : 'Our work generates measurable results that communities, donors, and partners can verify.'}
          />

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            <StatCard
              value={stats.childrenEducation}
              suffix="+"
              label={isSpanish ? 'niños en educación ambiental' : 'children in environmental education'}
            />
            <StatCard
              value={stats.turtleNests}
              label={isSpanish ? 'nidos de tortugas protegidos' : 'turtle nests protected'}
            />
            <StatCard
              value={stats.hatchlingsReleased}
              label={isSpanish ? 'crías liberadas' : 'hatchlings released'}
            />
            <StatCard
              value={stats.familiesTrained}
              label={isSpanish ? 'familias capacitadas' : 'families trained'}
            />
          </div>
        </div>
      </section>

      {/* Impact Areas */}
      <section className="section-pad bg-sand-50">
        <div className="container-custom">
          <SectionHeading
            title={isSpanish ? 'Áreas de Impacto' : 'Impact Areas'}
            lead={isSpanish
              ? 'Nuestro trabajo se organiza en cuatro áreas principales de conservación.'
              : 'Our work is organized into four main conservation areas.'}
          />

          <div className="grid md:grid-cols-2 gap-8">
            {impactAreas.map((area) => {
              const Icon = area.icon;
              return (
                <article key={area.id} className="bg-white rounded-lg p-6 md:p-8 shadow-card reveal">
                  <div className={`w-12 h-12 rounded-full ${area.color} flex items-center justify-center mb-6`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-forest-900 mb-6">
                    {area.title as string}
                  </h3>
                  <div className="space-y-4">
                    {area.stats.map((stat, idx) => (
                      <div key={idx} className="flex items-baseline justify-between border-b border-sand-100 pb-3">
                        <span className="text-2xl font-serif font-semibold text-forest-800">
                          {stat.prefix}{stat.value.toLocaleString()}
                        </span>
                        <span className="text-sm text-muted-foreground text-right">{stat.label}</span>
                      </div>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Additional Impact */}
      <section className="section-pad bg-background">
        <div className="container-custom">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center reveal">
              <div className="w-16 h-16 rounded-full bg-forest-100 flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8 text-forest-700" />
              </div>
              <h3 className="font-serif text-xl font-semibold text-forest-900 mb-2">
                {isSpanish ? 'Crecimiento Sostenible' : 'Sustainable Growth'}
              </h3>
              <p className="text-muted-foreground text-sm">
                {isSpanish
                  ? 'Nuestros programas han crecido consistentemente durante más de 18 años.'
                  : 'Our programs have grown consistently for over 18 years.'}
              </p>
            </div>
            <div className="text-center reveal">
              <div className="w-16 h-16 rounded-full bg-olive-100 flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-olive-700" />
              </div>
              <h3 className="font-serif text-xl font-semibold text-forest-900 mb-2">
                {isSpanish ? 'Comunidades Empoderadas' : 'Empowered Communities'}
              </h3>
              <p className="text-muted-foreground text-sm">
                {isSpanish
                  ? 'Trabajamos directamente con comunidades locales para crear líderes ambientales.'
                  : 'We work directly with local communities to create environmental leaders.'}
              </p>
            </div>
            <div className="text-center reveal">
              <div className="w-16 h-16 rounded-full bg-sand-200 flex items-center justify-center mx-auto mb-4">
                <Globe className="w-8 h-8 text-earth-700" />
              </div>
              <h3 className="font-serif text-xl font-semibold text-forest-900 mb-2">
                {isSpanish ? 'Impacto Global' : 'Global Impact'}
              </h3>
              <p className="text-muted-foreground text-sm">
                {isSpanish
                  ? 'Nuestro modelo de conservación inspira proyectos en todo el mundo.'
                  : 'Our conservation model inspires projects worldwide.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-pad bg-forest-900">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-medium text-white mb-6">
            {isSpanish 
              ? 'Ayúdanos a aumentar nuestro impacto'
              : 'Help us increase our impact'}
          </h2>
          <p className="text-forest-300 max-w-2xl mx-auto mb-8">
            {isSpanish
              ? 'Cada donación, cada hora de voluntariado, cada compartir en redes sociales nos ayuda a proteger la biodiversidad de Costa Rica.'
              : 'Every donation, every volunteer hour, every social media share helps us protect Costa Rica\'s biodiversity.'}
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="https://corcovadofoundation.org/donar/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              {isSpanish ? 'Hacer un donativo' : 'Make a donation'}
            </a>
            <Link
              to={isSpanish ? '/es/voluntariado' : '/volunteering'}
              className="btn-ghost text-white border-white/30 hover:bg-white/10"
            >
              {isSpanish ? 'Ser voluntario' : 'Become a volunteer'}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
