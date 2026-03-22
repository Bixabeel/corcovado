import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';

type Language = 'en' | 'es';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: (key: string) => string | Record<string, string>;
}

const translations = {
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.about': 'About Us',
    'nav.programs': 'Programs',
    'nav.impact': 'Our Impact',
    'nav.volunteering': 'Volunteering',
    'nav.allies': 'Allies',
    'nav.sponsors': 'Sponsors',
    'nav.news': 'News',
    'nav.contact': 'Contact Us',
    'nav.donate': 'Donate now',
    
    // Hero
    'hero.eyebrow': 'Costa Rica conservation / Osa Peninsula',
    'hero.title': 'Protecting one of the most biodiverse places on Earth.',
    'hero.lead': 'We restore ecosystems, protect endangered species, and empower local communities to safeguard the future of Corcovado.',
    'hero.cta.primary': 'Donate now',
    'hero.cta.secondary': 'Explore our work',
    'hero.point1': 'Community-led conservation',
    'hero.point2': 'Local and international volunteer pathways',
    'hero.point3': 'Measurable impact across land and sea',
    'hero.card.title': 'Immediate action',
    'hero.card.metric1': 'core conservation pillars',
    'hero.card.metric2': 'of 11 conservation areas served',
    'hero.card.metric3': 'languages, one mission',
    'hero.card.contact': 'Contact the team',
    
    // Trust band
    'trust.mission.label': 'Mission',
    'trust.mission.text': 'Protect the ecosystems of Costa Rica\'s South Pacific by promoting sustainable development and empowering local communities through environmental education.',
    'trust.vision.label': 'Vision',
    'trust.vision.text': 'Communities leading conservation with clarity, resilience, and long-term stewardship.',
    'trust.reach.label': 'Reach',
    'trust.reach.text': 'Rooted in the Osa Peninsula and active across much of Costa Rica\'s national conservation network.',
    
    // Stats
    'stats.eyebrow': 'Proof of work',
    'stats.title': 'Impact that is visible, measurable, and ongoing.',
    'stats.lead': 'Every program is designed to create results communities, donors, and partners can verify.',
    'stats.children': 'children in environmental education programs',
    'stats.students': 'students receiving hands-on education in rural schools',
    'stats.nests': 'sea turtle nests protected by 2020',
    'stats.hatchlings': 'hatchlings released to the sea',
    
    // Programs
    'programs.eyebrow': 'Main programs',
    'programs.title': 'Four pillars, one coherent conservation system.',
    'programs.lead': 'Our work is organized around four interconnected programs that protect biodiversity from every angle.',
    'programs.cta': 'Visit program',
    
    // Split section
    'split.eyebrow': 'How the organization works',
    'split.title': 'Education first. Community partnership always. Conservation with results.',
    'split.p1': 'The foundation uses education to engage local communities, supports public and private actors in sustainable development, and aligns conservation actions with measurable outcomes.',
    'split.p2': 'That structure makes our work calmer, clearer, and more trustworthy. It also lets every program breathe without competing for attention.',
    'split.cta.primary': 'Read more about us',
    'split.cta.secondary': 'See impact',
    
    // Impact
    'impact.eyebrow': 'Impact sections',
    'impact.title': 'Built from decades of field experience.',
    'impact.lead': 'These blocks preserve our core work while reducing saturation and increasing clarity.',
    'impact.who.title': 'Who we are',
    'impact.who.text': 'A nonprofit leader in conservation, working with people to protect natural resources in the Osa Peninsula and beyond.',
    'impact.what.title': 'What we do',
    'impact.what.text': 'Education, community empowerment, sustainable tourism, and wildlife-area strengthening.',
    'impact.where.title': 'Where we work',
    'impact.where.text': 'From the Osa Peninsula to a broader conservation footprint across Costa Rica.',
    'impact.our.title': 'Our impact',
    'impact.our.text': 'Staff, donors, volunteers, and members moving measurable biodiversity and community outcomes forward.',
    'impact.cta': 'Open page',
    
    // Donation strip
    'donation.eyebrow': 'Support the mission',
    'donation.title': 'Your support becomes action on the ground.',
    'donation.lead': 'Donors, volunteers, and members are the engine behind the conservation model.',
    'donation.cta': 'Donate now',
    
    // Causes
    'causes.eyebrow': 'Donate to our causes',
    'causes.title': 'Support the projects that move conservation forward.',
    'causes.lead': 'Each cause card links to a verified donation pathway with measurable impact.',
    'causes.cta': 'Donate now',
    
    // Volunteer
    'volunteer.eyebrow': 'Volunteering',
    'volunteer.title': 'Make participation feel simple and immediate.',
    'volunteer.lead': 'The volunteer pathways stay intact, but the visual hierarchy makes them easier to understand instantly.',
    'volunteer.cta': 'Open volunteering',
    
    // Newsletter
    'newsletter.eyebrow': 'Stay connected',
    'newsletter.title': 'News, events, and field updates.',
    'newsletter.lead': 'Keep the newsletter section calm and useful. The call to action should feel like an invitation, not a wall of forms.',
    'newsletter.placeholder': 'Email address',
    'newsletter.cta': 'Subscribe',
    
    // Contact
    'contact.eyebrow': 'Contact',
    'contact.title': 'Get in touch with our team.',
    'contact.lead': 'The form is ready for a backend endpoint or third-party service without changing the front-end structure.',
    'contact.form.name': 'Full Name',
    'contact.form.email': 'Email',
    'contact.form.subject': 'Subject',
    'contact.form.message': 'Inquiry',
    'contact.form.cta': 'Send message',
    
    // Final CTA
    'final.eyebrow': 'Final action',
    'final.title': 'The future of Corcovado is shaped by the choices made today.',
    'final.lead': 'Conservation becomes durable when people can understand it quickly and support it easily.',
    'final.cta.primary': 'Donate now',
    'final.cta.secondary': 'Contact us',
    
    // Footer
    'footer.tagline': 'Conservation, education, and community partnership in Costa Rica.',
    'footer.explore': 'Explore',
    'footer.donate': 'Donate',
    'footer.languages': 'Languages',
    'footer.copyright': '© 2026 Corcovado Foundation. All rights reserved.',
    'footer.backToTop': 'Back to top',
    
    // Common
    'common.readMore': 'Read more',
    'common.learnMore': 'Learn more',
    'common.viewAll': 'View all',
    'common.loading': 'Loading...',
    'common.error': 'Something went wrong. Please try again.',
    'common.empty': 'No items to display.',
    'common.comingSoon': 'Coming soon',
    
    // Programs page
    'programs.page.title': 'Our Programs',
    'programs.page.lead': 'Four interconnected initiatives working together to protect Costa Rica\'s natural heritage.',
    
    // About page
    'about.page.title': 'About Us',
    'about.page.lead': 'Local activists dedicated to the preservation and conservation of Costa Rica\'s fragile biodiversity.',
    'about.mission.title': 'Our Mission',
    'about.vision.title': 'Our Vision',
    'about.who.title': 'Who We Are',
    'about.what.title': 'What We Do',
    
    // Impact page
    'impact.page.title': 'Our Impact',
    'impact.page.lead': 'Measurable results and transparent conservation outcomes across our work.',
    'impact.restoration.title': 'Ecosystem Restoration',
    'impact.climate.title': 'Climate Solutions',
    'impact.education.title': 'Environmental Education',
    'impact.turtles.title': 'Sea Turtle Conservation',
    
    // Volunteering page
    'volunteer.page.title': 'Volunteering',
    'volunteer.page.lead': 'Join our team of dedicated volunteers working to protect Costa Rica\'s natural heritage.',
    'volunteer.requirements.title': 'Requirements',
    'volunteer.costs.title': 'Program Costs',
    'volunteer.dates.title': 'Available Dates',
    
    // Contact page
    'contact.page.title': 'Contact Us',
    'contact.page.lead': 'We\'d love to hear from you. Reach out to our team for any inquiries.',
    
    // Allies page
    'allies.page.title': 'Our Allies',
    'allies.page.lead': 'Strategic partners who share our vision for conservation and community empowerment.',
    
    // Sponsors page
    'sponsors.page.title': 'Support the Mission',
    'sponsors.page.lead': 'Corporate partners making our conservation work possible.',
    'sponsors.cta': 'Become a sponsor',
    
    // News page
    'news.page.title': 'News & Events',
    'news.page.lead': 'Stories, updates, and announcements from the field.',
    'news.empty': 'No news items available at the moment.',
    
    // Calendar page
    'calendar.page.title': 'Events Calendar',
    'calendar.page.lead': 'Upcoming activities and conservation dates.',
    'calendar.empty': 'No upcoming events scheduled. Check back soon!',
  },
  es: {
    // Navigation
    'nav.home': 'Inicio',
    'nav.about': 'Nosotros',
    'nav.programs': 'Programas',
    'nav.impact': 'Impacto',
    'nav.volunteering': 'Voluntariado',
    'nav.allies': 'Aliados',
    'nav.sponsors': 'Patrocinadores',
    'nav.news': 'Noticias',
    'nav.contact': 'Contacto',
    'nav.donate': 'Donar ahora',
    
    // Hero
    'hero.eyebrow': 'Conservación en Costa Rica / Península de Osa',
    'hero.title': 'Restaura ecosistemas. Empodera comunidades. Protege el futuro.',
    'hero.lead': 'La Fundación Corcovado impulsa la educación ambiental, la restauración de ecosistemas, la conservación de tortugas marinas y la resiliencia climática en una de las regiones con mayor biodiversidad de la Tierra.',
    'hero.cta.primary': 'Dona ahora',
    'hero.cta.secondary': 'Explora nuestro trabajo',
    'hero.point1': 'Conservación liderada por la comunidad',
    'hero.point2': 'Rutas de voluntariado local e internacional',
    'hero.point3': 'Impacto medible en tierra y mar',
    'hero.card.title': 'Acción inmediata',
    'hero.card.metric1': 'pilares de conservación',
    'hero.card.metric2': 'de 11 áreas de conservación atendidas',
    'hero.card.metric3': 'idiomas, una misión',
    'hero.card.contact': 'Contacta al equipo',
    
    // Trust band
    'trust.mission.label': 'Misión',
    'trust.mission.text': 'Proteger los ecosistemas del Pacífico Sur de Costa Rica promoviendo el desarrollo sostenible y empoderando a las comunidades locales a través de la educación ambiental.',
    'trust.vision.label': 'Visión',
    'trust.vision.text': 'Comunidades liderando la conservación de ecosistemas, comprometidas con el desarrollo sostenible y el bienestar de las generaciones futuras.',
    'trust.reach.label': 'Alcance',
    'trust.reach.text': 'Con raíces en la Península de Osa y activos en gran parte de la red nacional de conservación de Costa Rica.',
    
    // Stats
    'stats.eyebrow': 'Prueba de trabajo',
    'stats.title': 'Impacto visible, medible y continuo.',
    'stats.lead': 'Cada programa está diseñado para crear resultados que comunidades, donantes y socios pueden verificar.',
    'stats.children': 'niños en programas de educación ambiental',
    'stats.students': 'estudiantes recibiendo educación práctica en escuelas rurales',
    'stats.nests': 'nidos de tortugas marinas protegidos hasta 2020',
    'stats.hatchlings': 'crías liberadas al mar',
    
    // Programs
    'programs.eyebrow': 'Programas principales',
    'programs.title': 'Cuatro pilares, un sistema de conservación coherente',
    'programs.lead': 'Nuestro trabajo se organiza en torno a cuatro programas interconectados que abordan la conservación desde múltiples ángulos.',
    'programs.cta': 'Visitar programa',
    
    // Split section
    'split.eyebrow': 'Cómo funciona la organización',
    'split.title': 'Educación primero. Alianza comunitaria siempre. Conservación con resultados.',
    'split.p1': 'La fundación utiliza la educación para involucrar a las comunidades locales, apoya a actores públicos y privados en el desarrollo sostenible y alinea las acciones de conservación con resultados medibles.',
    'split.p2': 'Esa estructura hace que nuestro trabajo sea más calmado, fácil de entender y confiable. También permite que cada programa respire sin competir por la atención.',
    'split.cta.primary': 'Lee más sobre nosotros',
    'split.cta.secondary': 'Ver impacto',
    
    // Impact
    'impact.eyebrow': 'Secciones de impacto',
    'impact.title': 'Construido a partir de décadas de experiencia de campo',
    'impact.lead': 'Estos bloques preservan nuestro trabajo principal pero reorganizan la presentación para reducir la saturación y aumentar la claridad.',
    'impact.who.title': 'Quiénes somos',
    'impact.who.text': 'Un líder sin fines de lucro en conservación, trabajando con personas para proteger los recursos naturales en la Península de Osa y más allá.',
    'impact.what.title': 'Qué hacemos',
    'impact.what.text': 'Educación, empoderamiento comunitario, turismo sostenible y fortalecimiento de áreas silvestres.',
    'impact.where.title': 'Dónde trabajamos',
    'impact.where.text': 'Desde la Península de Osa hasta una huella de conservación más amplia en Costa Rica.',
    'impact.our.title': 'Nuestro impacto',
    'impact.our.text': 'Personal, donantes, voluntarios y miembros impulsando resultados medibles de biodiversidad y comunidad.',
    'impact.cta': 'Abrir página',
    
    // Donation strip
    'donation.eyebrow': 'Apoya la misión',
    'donation.title': 'El financiamiento se convierte en acción en el terreno.',
    'donation.lead': 'Los donantes, voluntarios y miembros son el motor detrás del modelo de conservación.',
    'donation.cta': 'Donar ahora',
    
    // Causes
    'causes.eyebrow': 'Dona a nuestras causas',
    'causes.title': 'Tu apoyo tiene un impacto directo.',
    'causes.lead': 'Cada tarjeta de causa está vinculada a una vía de donación verificada. Tu contribución es deducible de impuestos en Costa Rica, EE.UU. y Reino Unido.',
    'causes.cta': 'Donar ahora',
    
    // Volunteer
    'volunteer.eyebrow': 'Voluntariado',
    'volunteer.title': 'Haz que la participación sea simple e inmediata',
    'volunteer.lead': 'Las vías de voluntariado permanecen intactas, pero la jerarquía visual ahora las hace más fáciles de entender.',
    'volunteer.cta': 'Abrir voluntariado',
    
    // Newsletter
    'newsletter.eyebrow': 'Mantente conectado',
    'newsletter.title': 'Noticias, eventos y actualizaciones de campo.',
    'newsletter.lead': 'Mantén la sección del boletín, pero elimina el ruido. La llamada a la acción debe sentirse como una invitación, no como un muro de formularios.',
    'newsletter.placeholder': 'Correo electrónico',
    'newsletter.cta': 'Suscribirse',
    
    // Contact
    'contact.eyebrow': 'Contacto',
    'contact.title': 'Ponte en contacto con nuestro equipo',
    'contact.lead': 'El formulario está listo para un endpoint de backend o un servicio de terceros sin cambiar la estructura del front-end.',
    'contact.form.name': 'Nombre completo',
    'contact.form.email': 'Correo electrónico',
    'contact.form.subject': 'Asunto',
    'contact.form.message': 'Mensaje',
    'contact.form.cta': 'Enviar mensaje',
    
    // Final CTA
    'final.eyebrow': 'Acción final',
    'final.title': 'El futuro de Corcovado está moldeado por las decisiones de hoy',
    'final.lead': 'La conservación se vuelve duradera cuando las personas pueden entenderla rápidamente y apoyarla fácilmente.',
    'final.cta.primary': 'Dona ahora',
    'final.cta.secondary': 'Contáctanos',
    
    // Footer
    'footer.tagline': 'Conservación, educación y alianza comunitaria en Costa Rica.',
    'footer.explore': 'Explorar',
    'footer.donate': 'Donar',
    'footer.languages': 'Idiomas',
    'footer.copyright': '© 2026 Fundación Corcovado. Todos los derechos reservados.',
    'footer.backToTop': 'Volver arriba',
    
    // Common
    'common.readMore': 'Leer más',
    'common.learnMore': 'Saber más',
    'common.viewAll': 'Ver todo',
    'common.loading': 'Cargando...',
    'common.error': 'Algo salió mal. Por favor intenta de nuevo.',
    'common.empty': 'No hay elementos para mostrar.',
    'common.comingSoon': 'Próximamente',
    
    // Programs page
    'programs.page.title': 'Nuestros Programas',
    'programs.page.lead': 'Cuatro iniciativas interconectadas que trabajan juntas para proteger el patrimonio natural de Costa Rica.',
    
    // About page
    'about.page.title': 'Nosotros',
    'about.page.lead': 'Activistas locales dedicados a la preservación y conservación de la frágil biodiversidad de Costa Rica.',
    'about.mission.title': 'Nuestra Misión',
    'about.vision.title': 'Nuestra Visión',
    'about.who.title': 'Quiénes Somos',
    'about.what.title': 'Qué Hacemos',
    
    // Impact page
    'impact.page.title': 'Nuestro Impacto',
    'impact.page.lead': 'Somos parte de una gran cadena de personas de todo el mundo que intentan hacer de este mundo un lugar mejor.',
    'impact.restoration.title': 'Restauración de Ecosistemas',
    'impact.climate.title': 'Soluciones Climáticas',
    'impact.education.title': 'Educación Ambiental',
    'impact.turtles.title': 'Conservación de Tortugas Marinas',
    
    // Volunteering page
    'volunteer.page.title': 'Voluntariado',
    'volunteer.page.lead': 'Únete a nuestro equipo de voluntarios dedicados a proteger el patrimonio natural de Costa Rica.',
    'volunteer.requirements.title': 'Requisitos',
    'volunteer.costs.title': 'Costos del Programa',
    'volunteer.dates.title': 'Fechas Disponibles',
    
    // Contact page
    'contact.page.title': 'Contáctanos',
    'contact.page.lead': 'Comunícate con nuestro equipo para colaborar, hacer preguntas o apoyar nuestro trabajo.',
    
    // Allies page
    'allies.page.title': 'Nuestros Aliados',
    'allies.page.lead': 'Socios estratégicos que comparten nuestra visión de conservación y empoderamiento comunitario.',
    
    // Sponsors page
    'sponsors.page.title': 'Apoya la Misión',
    'sponsors.page.lead': 'Socios corporativos que hacen posible nuestro trabajo de conservación.',
    'sponsors.cta': 'Conviértete en patrocinador',
    
    // News page
    'news.page.title': 'Noticias y Eventos',
    'news.page.lead': 'Últimas actualizaciones del campo, éxitos de conservación y próximos eventos.',
    'news.empty': 'No hay noticias disponibles en este momento.',
    
    // Calendar page
    'calendar.page.title': 'Calendario de Eventos',
    'calendar.page.lead': 'Próximos eventos, oportunidades de voluntariado y actividades de conservación.',
    'calendar.empty': 'No hay eventos programados. ¡Vuelve pronto!',
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>('en');

  useEffect(() => {
    // Check URL path for language
    const path = window.location.pathname;
    if (path.startsWith('/es')) {
      setLanguageState('es');
    } else {
      setLanguageState('en');
    }
  }, []);

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    // Update URL without reloading
    const currentPath = window.location.pathname;
    const newPath = lang === 'es' 
      ? `/es${currentPath.replace(/^\/es/, '')}`
      : currentPath.replace(/^\/es/, '');
    window.history.pushState({}, '', newPath || '/');
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguage(language === 'en' ? 'es' : 'en');
  }, [language, setLanguage]);

  const t = useCallback((key: string): string | Record<string, string> => {
    const keys = key.split('.');
    let value: unknown = translations[language];
    
    for (const k of keys) {
      if (value && typeof value === 'object' && k in value) {
        value = (value as Record<string, unknown>)[k];
      } else {
        return key; // Return key if translation not found
      }
    }
    
    return value as string | Record<string, string>;
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
