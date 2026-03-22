import { useEffect } from 'react';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { SectionHeading, ContactCard } from '@/components/ui-custom';
import { contactInfo } from '@/data/siteData';

export function Contact() {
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
            src="https://corcovadofoundation.org/wp-content/uploads/2020/02/amigos.jpg"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative container-custom">
          <div className="max-w-3xl">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-olive-400 mb-4 block">
              {isSpanish ? 'Contacto' : 'Contact'}
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-medium text-white mb-6">
              {t('contact.page.title') as string}
            </h1>
            <p className="text-lg md:text-xl text-white/80 leading-relaxed">
              {t('contact.page.lead') as string}
            </p>
          </div>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="section-pad bg-background">
        <div className="container-custom">
          <SectionHeading
            title={isSpanish ? 'Nuestras Oficinas' : 'Our Offices'}
            lead={isSpanish
              ? 'Contamos con diferentes ubicaciones según el área de trabajo. No dudes en contactarnos.'
              : 'We have different locations depending on the work area. Do not hesitate to contact us.'}
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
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
        </div>
      </section>

      {/* Contact Form */}
      <section className="section-pad bg-sand-50">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
            {/* Form */}
            <div className="reveal">
              <span className="eyebrow">
                {isSpanish ? 'Envíanos un mensaje' : 'Send us a message'}
              </span>
              <h2 className="text-3xl md:text-4xl font-serif font-medium text-forest-900 mb-6">
                {isSpanish ? 'Formulario de Contacto' : 'Contact Form'}
              </h2>
              <form
                className="bg-white rounded-lg p-6 md:p-8 shadow-card"
                onSubmit={(e) => {
                  e.preventDefault();
                  alert(isSpanish ? '¡Mensaje enviado! Te responderemos pronto.' : 'Message sent! We will get back to you soon.');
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
                  <Send className="w-4 h-4 mr-2" />
                  {t('contact.form.cta') as string}
                </button>
              </form>
            </div>

            {/* Info */}
            <div className="reveal">
              <span className="eyebrow">
                {isSpanish ? 'Información' : 'Information'}
              </span>
              <h2 className="text-3xl md:text-4xl font-serif font-medium text-forest-900 mb-6">
                {isSpanish ? '¿Cómo podemos ayudarte?' : 'How can we help you?'}
              </h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-forest-100 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-forest-700" />
                  </div>
                  <div>
                    <h4 className="font-serif text-lg font-semibold text-forest-900 mb-1">
                      {isSpanish ? 'Ubicación' : 'Location'}
                    </h4>
                    <p className="text-muted-foreground text-sm">
                      {isSpanish
                        ? 'Nuestra sede principal está en Moravia, San José. También tenemos oficinas en la Península de Osa.'
                        : 'Our main office is in Moravia, San José. We also have offices in the Osa Peninsula.'}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-olive-100 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-olive-700" />
                  </div>
                  <div>
                    <h4 className="font-serif text-lg font-semibold text-forest-900 mb-1">
                      {isSpanish ? 'Teléfono' : 'Phone'}
                    </h4>
                    <p className="text-muted-foreground text-sm">
                      {isSpanish
                        ? 'Llámanos al +506 2297 3013 durante horario de oficina.'
                        : 'Call us at +506 2297 3013 during office hours.'}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-sand-200 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-earth-700" />
                  </div>
                  <div>
                    <h4 className="font-serif text-lg font-semibold text-forest-900 mb-1">
                      {isSpanish ? 'Correo electrónico' : 'Email'}
                    </h4>
                    <p className="text-muted-foreground text-sm">
                      {isSpanish
                        ? 'Escríbenos a info@corcovadofoundation.org y te responderemos en 24-48 horas.'
                        : 'Write to us at info@corcovadofoundation.org and we will respond within 24-48 hours.'}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5 text-blue-700" />
                  </div>
                  <div>
                    <h4 className="font-serif text-lg font-semibold text-forest-900 mb-1">
                      {isSpanish ? 'Horario de atención' : 'Office hours'}
                    </h4>
                    <p className="text-muted-foreground text-sm">
                      {isSpanish
                        ? 'Lunes a Viernes: 8:00 AM - 5:00 PM (Hora de Costa Rica, GMT-6)'
                        : 'Monday to Friday: 8:00 AM - 5:00 PM (Costa Rica time, GMT-6)'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="section-pad bg-background">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-12 reveal">
            <span className="eyebrow">
              {isSpanish ? 'Ubicación' : 'Location'}
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-medium text-forest-900 mb-4">
              {isSpanish ? 'Encuéntranos' : 'Find us'}
            </h2>
            <p className="text-muted-foreground">
              {isSpanish
                ? 'Nuestra sede principal está ubicada en Moravia, San José, Costa Rica.'
                : 'Our main office is located in Moravia, San José, Costa Rica.'}
            </p>
          </div>
          <div className="aspect-video bg-sand-100 rounded-lg overflow-hidden reveal">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3929.635438085994!2d-84.0505!3d9.9615!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zOcKwNTcnNDEuNCJOIDg0wrAwMycwMS44Ilc!5e0!3m2!1sen!2scr!4v1609459200000!5m2!1sen!2scr"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={isSpanish ? 'Ubicación de la Fundación Corcovado' : 'Corcovado Foundation Location'}
            />
          </div>
        </div>
      </section>
    </>
  );
}
