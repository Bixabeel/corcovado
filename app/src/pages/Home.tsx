import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { SectionHeading, ProgramCard, StatCard, CauseCard, VolunteerCard, ContactCard } from '@/components/ui-custom';
import { programs, stats, donationCauses, volunteerPrograms, contactInfo } from '@/data/siteData';

export function Home() {
  const { language, t } = useLanguage();
  const isSpanish = language === 'es';

  // Reveal animation on scroll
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
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="https://corcovadofoundation.org/wp-content/uploads/2019/09/causa1.jpg"
            alt=""
            className="w-full h-full object-cover"
            loading="eager"
          />
          <div className="hero-overlay" />
        </div>

        {/* Content */}
        <div className="relative container-custom pt-24 pb-16">
          <div className="grid lg:grid-cols-3 gap-8 lg:gap-12 items-center">
            {/* Main Copy */}
            <div className="lg:col-span-2 text-white">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-sand-300 mb-4 block">
                {t('hero.eyebrow') as string}
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-medium text-white mb-6 leading-tight">
                {t('hero.title') as string}
              </h1>
              <p className="text-lg md:text-xl text-white/90 leading-relaxed mb-8 max-w-2xl">
                {t('hero.lead') as string}
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap gap-4 mb-8">
                <a
                  href="https://corcovadofoundation.org/donar/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  {t('hero.cta.primary') as string}
                </a>
                <Link
                  to={isSpanish ? '/es/nosotros' : '/about'}
                  className="btn-secondary"
                >
                  {t('hero.cta.secondary') as string}
                </Link>
              </div>

              {/* Key Points */}
              <ul className="space-y-2">
                {[t('hero.point1'), t('hero.point2'), t('hero.point3')].map((point, index) => (
                  <li key={index} className="flex items-center gap-2 text-white/80 text-sm">
                    <Check className="w-4 h-4 text-olive-400 flex-shrink-0" />
                    {point as string}
                  </li>
                ))}
              </ul>
            </div>

            {/* Hero Card */}
            <div className="glass-card p-6 md:p-8">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-forest-700 mb-6">
                {t('hero.card.title') as string}
              </h2>
              <div className="space-y-6">
                <div>
                  <span className="text-4xl font-serif font-semibold text-forest-800">4</span>
                  <p className="text-sm text-muted-foreground mt-1">
                    {t('hero.card.metric1') as string}
                  </p>
                </div>
                <div>
                  <span className="text-4xl font-serif font-semibold text-forest-800">9</span>
                  <p className="text-sm text-muted-foreground mt-1">
                    {t('hero.card.metric2') as string}
                  </p>
                </div>
                <div>
                  <span className="text-4xl font-serif font-semibold text-forest-800">2</span>
                  <p className="text-sm text-muted-foreground mt-1">
                    {t('hero.card.metric3') as string}
                  </p>
                </div>
              </div>
              <Link
                to={isSpanish ? '/es/contacto' : '/contact'}
                className="card-link mt-6 inline-flex items-center"
              >
                {t('hero.card.contact') as string}
                <ArrowRight className="w-4 h-4 ml-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Band */}
      <section className="section-pad-tight bg-sand-100">
        <div className="container-custom">
          <div className="grid md:grid-cols-3 gap-8 md:gap-12">
            <div className="trust-item">
              <span className="trust-label">{t('trust.mission.label') as string}</span>
              <p className="text-forest-800 leading-relaxed">
                {t('trust.mission.text') as string}
              </p>
            </div>
            <div className="trust-item">
              <span className="trust-label">{t('trust.vision.label') as string}</span>
              <p className="text-forest-800 leading-relaxed">
                {t('trust.vision.text') as string}
              </p>
            </div>
            <div className="trust-item">
              <span className="trust-label">{t('trust.reach.label') as string}</span>
              <p className="text-forest-800 leading-relaxed">
                {t('trust.reach.text') as string}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-pad bg-background">
        <div className="container-custom">
          <SectionHeading
            eyebrow={t('stats.eyebrow') as string}
            title={t('stats.title') as string}
            lead={t('stats.lead') as string}
          />

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            <StatCard
              value={stats.childrenEducation}
              suffix="+"
              label={t('stats.children') as string}
            />
            <StatCard
              value={stats.studentsMonthly}
              suffix="/month"
              label={t('stats.students') as string}
            />
            <StatCard
              value={stats.turtleNests}
              label={t('stats.nests') as string}
            />
            <StatCard
              value={stats.hatchlingsReleased}
              label={t('stats.hatchlings') as string}
            />
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section className="section-pad bg-sand-50">
        <div className="container-custom">
          <SectionHeading
            eyebrow={t('programs.eyebrow') as string}
            title={t('programs.title') as string}
            lead={t('programs.lead') as string}
          />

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

      {/* Split Section */}
      <section className="section-pad bg-background">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div className="order-2 lg:order-1">
              <img
                src="https://corcovadofoundation.org/wp-content/uploads/2022/08/Mask-General.png"
                alt=""
                className="w-full rounded-lg shadow-elevated"
                loading="lazy"
                width="600"
                height="400"
              />
            </div>
            <div className="order-1 lg:order-2">
              <span className="eyebrow">{t('split.eyebrow') as string}</span>
              <h2 className="text-3xl md:text-4xl font-serif font-medium text-forest-900 mb-6">
                {t('split.title') as string}
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                {t('split.p1') as string}
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                {t('split.p2') as string}
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  to={isSpanish ? '/es/nosotros' : '/about'}
                  className="btn-primary"
                >
                  {t('split.cta.primary') as string}
                </Link>
                <Link
                  to={isSpanish ? '/es/impacto' : '/impact'}
                  className="btn-ghost"
                >
                  {t('split.cta.secondary') as string}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Cards Section */}
      <section className="section-pad bg-sand-50">
        <div className="container-custom">
          <SectionHeading
            eyebrow={t('impact.eyebrow') as string}
            title={t('impact.title') as string}
            lead={t('impact.lead') as string}
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: t('impact.who.title'), text: t('impact.who.text'), href: isSpanish ? '/es/nosotros' : '/about' },
              { title: t('impact.what.title'), text: t('impact.what.text'), href: isSpanish ? '/es/nosotros' : '/about' },
              { title: t('impact.where.title'), text: t('impact.where.text'), href: isSpanish ? '/es/nosotros' : '/about' },
              { title: t('impact.our.title'), text: t('impact.our.text'), href: isSpanish ? '/es/impacto' : '/impact' },
            ].map((item, index) => (
              <article key={index} className="impact-card reveal">
                <h3 className="font-serif text-xl font-semibold text-forest-900 mb-3">
                  {item.title as string}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  {item.text as string}
                </p>
                <Link to={item.href} className="card-link">
                  {t('impact.cta') as string}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Donation Strip */}
      <section className="section-pad bg-forest-900">
        <div className="container-custom">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="text-center lg:text-left">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-olive-400 mb-4 block">
                {t('donation.eyebrow') as string}
              </span>
              <h2 className="text-3xl md:text-4xl font-serif font-medium text-white mb-4">
                {t('donation.title') as string}
              </h2>
              <p className="text-forest-300 max-w-xl">
                {t('donation.lead') as string}
              </p>
            </div>
            <a
              href="https://corcovadofoundation.org/donar/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary whitespace-nowrap"
            >
              {t('donation.cta') as string}
            </a>
          </div>
        </div>
      </section>

      {/* Causes Section */}
      <section className="section-pad bg-background">
        <div className="container-custom">
          <SectionHeading
            eyebrow={t('causes.eyebrow') as string}
            title={t('causes.title') as string}
            lead={t('causes.lead') as string}
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {donationCauses.map((cause) => (
              <div key={cause.id} className="reveal">
                <CauseCard
                  title={isSpanish ? cause.titleEs : cause.title}
                  image={cause.image}
                  href={cause.href}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Volunteer Section */}
      <section className="section-pad bg-sand-50">
        <div className="container-custom">
          <SectionHeading
            eyebrow={t('volunteer.eyebrow') as string}
            title={t('volunteer.title') as string}
            lead={t('volunteer.lead') as string}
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

      {/* Newsletter Section */}
      <section className="section-pad bg-background">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div>
              <span className="eyebrow">{t('newsletter.eyebrow') as string}</span>
              <h2 className="text-3xl md:text-4xl font-serif font-medium text-forest-900 mb-4">
                {t('newsletter.title') as string}
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                {t('newsletter.lead') as string}
              </p>
            </div>
            <form
              className="flex flex-col sm:flex-row gap-4"
              onSubmit={(e) => {
                e.preventDefault();
                alert('Thank you for subscribing!');
              }}
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                placeholder={t('newsletter.placeholder') as string}
                className="form-input flex-1"
                required
              />
              <button type="submit" className="btn-primary whitespace-nowrap">
                {t('newsletter.cta') as string}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section-pad bg-sand-50">
        <div className="container-custom">
          <SectionHeading
            eyebrow={t('contact.eyebrow') as string}
            title={t('contact.title') as string}
            lead={t('contact.lead') as string}
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <ContactCard
              title={contactInfo.headquarters.name}
              address={contactInfo.headquarters.address}
              phone={contactInfo.headquarters.phone}
              email={contactInfo.headquarters.email}
            />
            <ContactCard
              title={contactInfo.environmentalEducation.name}
              address={contactInfo.environmentalEducation.address}
              phone={contactInfo.environmentalEducation.phone}
              email={contactInfo.environmentalEducation.email}
            />
            <ContactCard
              title={contactInfo.seaTurtles.name}
              address={contactInfo.seaTurtles.address}
              phone={contactInfo.seaTurtles.phone}
              email={contactInfo.seaTurtles.email}
            />
            <ContactCard
              title={contactInfo.biohostel.name}
              address={contactInfo.biohostel.address}
              phone={contactInfo.biohostel.phone}
              email={contactInfo.biohostel.email}
            />
          </div>

          {/* Contact Form */}
          <div className="max-w-2xl mx-auto">
            <form
              className="bg-white rounded-lg p-6 md:p-8 shadow-card"
              onSubmit={(e) => {
                e.preventDefault();
                alert('Message sent! We will get back to you soon.');
              }}
            >
              <div className="grid sm:grid-cols-2 gap-6 mb-6">
                <div>
                  <label htmlFor="contact-name" className="form-label">
                    {t('contact.form.name') as string}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    className="form-input"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="form-label">
                    {t('contact.form.email') as string}
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    className="form-input"
                    required
                  />
                </div>
              </div>
              <div className="mb-6">
                <label htmlFor="contact-subject" className="form-label">
                  {t('contact.form.subject') as string}
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  className="form-input"
                />
              </div>
              <div className="mb-6">
                <label htmlFor="contact-message" className="form-label">
                  {t('contact.form.message') as string}
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  className="form-input resize-none"
                  required
                />
              </div>
              <button type="submit" className="btn-primary w-full">
                {t('contact.form.cta') as string}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section-pad bg-forest-800">
        <div className="container-custom">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="text-center lg:text-left">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-olive-400 mb-4 block">
                {t('final.eyebrow') as string}
              </span>
              <h2 className="text-3xl md:text-4xl font-serif font-medium text-white mb-4">
                {t('final.title') as string}
              </h2>
              <p className="text-forest-300 max-w-xl">
                {t('final.lead') as string}
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <a
                href="https://corcovadofoundation.org/donar/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                {t('final.cta.primary') as string}
              </a>
              <Link
                to={isSpanish ? '/es/contacto' : '/contact'}
                className="btn-ghost text-white border-white/30 hover:bg-white/10"
              >
                {t('final.cta.secondary') as string}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
