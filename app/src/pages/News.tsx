import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Newspaper, FileText } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export function News() {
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

  // Empty state - no news items
  const hasNews = false;

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 bg-forest-900">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://corcovadofoundation.org/wp-content/uploads/2019/09/causa3.jpg"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative container-custom">
          <div className="max-w-3xl">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-olive-400 mb-4 block">
              {isSpanish ? 'Noticias y Eventos' : 'News & Events'}
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-medium text-white mb-6">
              {t('news.page.title') as string}
            </h1>
            <p className="text-lg md:text-xl text-white/80 leading-relaxed">
              {t('news.page.lead') as string}
            </p>
          </div>
        </div>
      </section>

      {/* News Content */}
      <section className="section-pad bg-background">
        <div className="container-custom">
          {!hasNews ? (
            // Empty State
            <div className="empty-state reveal">
              <div className="empty-state-icon">
                <Newspaper className="w-16 h-16 mx-auto text-sand-400" />
              </div>
              <h3 className="text-xl font-serif text-forest-800 mb-2">
                {t('news.empty') as string}
              </h3>
              <p className="text-muted-foreground max-w-md mx-auto mb-8">
                {isSpanish
                  ? 'Estamos trabajando en nuevas historias. Vuelve pronto para leer sobre nuestros últimos logros de conservación.'
                  : 'We are working on new stories. Check back soon to read about our latest conservation achievements.'}
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link
                  to={isSpanish ? '/es/calendario' : '/calendar'}
                  className="btn-primary"
                >
                  <Calendar className="w-4 h-4 mr-2" />
                  {isSpanish ? 'Ver calendario de eventos' : 'View events calendar'}
                </Link>
                <Link
                  to={isSpanish ? '/es/impacto' : '/impact'}
                  className="btn-ghost"
                >
                  <FileText className="w-4 h-4 mr-2" />
                  {isSpanish ? 'Ver nuestro impacto' : 'See our impact'}
                </Link>
              </div>
            </div>
          ) : (
            // News Grid (when there are news items)
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {/* News items would go here */}
            </div>
          )}
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="section-pad bg-sand-50">
        <div className="container-custom">
          <div className="max-w-2xl mx-auto text-center reveal">
            <h2 className="text-3xl md:text-4xl font-serif font-medium text-forest-900 mb-4">
              {isSpanish ? 'Mantente informado' : 'Stay informed'}
            </h2>
            <p className="text-muted-foreground mb-8">
              {isSpanish
                ? 'Suscríbete a nuestro boletín para recibir las últimas noticias y actualizaciones de campo.'
                : 'Subscribe to our newsletter to receive the latest news and field updates.'}
            </p>
            <form
              className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto"
              onSubmit={(e) => {
                e.preventDefault();
                alert(isSpanish ? '¡Gracias por suscribirte!' : 'Thank you for subscribing!');
              }}
            >
              <input
                type="email"
                placeholder={isSpanish ? 'Correo electrónico' : 'Email address'}
                className="form-input flex-1"
                required
              />
              <button type="submit" className="btn-primary whitespace-nowrap">
                {isSpanish ? 'Suscribirse' : 'Subscribe'}
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
