// Site data for Corcovado Foundation

export const siteConfig = {
  name: "Corcovado Foundation",
  tagline: "Restore ecosystems. Empower communities.",
  description: "Corcovado Foundation protects one of Costa Rica's most biodiverse regions through conservation, education, restoration, and community empowerment.",
  url: "https://corcovadofoundation.org",
  logo: "https://corcovadofoundation.org/wp-content/themes/bootstrap-4/assets/imgs/logo.png",
  logoBorder: "https://corcovadofoundation.org/wp-content/themes/bootstrap-4/assets/imgs/logo-border.png",
  social: {
    facebook: "https://www.facebook.com/funcorco/",
    instagram: "https://www.instagram.com/fundacioncorcovado",
    linkedin: "https://www.linkedin.com/company/fundacioncorcovado",
    youtube: "https://www.youtube.com/user/funcorco",
    whatsapp: "https://api.whatsapp.com/send?phone=50672395243",
    messenger: "https://m.me/fundacioncorcovado",
  }
};

export const contactInfo = {
  headquarters: {
    name: "Headquarters",
    address: "Moravia, San José",
    phone: "+506 2297 3013",
    email: "info@corcovadofoundation.org",
  },
  environmentalEducation: {
    name: "Environmental Education",
    address: "25 meters west of Río Tortuga, El Progreso de Drake",
    phone: "+506 5009 8825",
    email: "helena@corcovadofoundation.org",
  },
  seaTurtles: {
    name: "Sea Turtles Conservation",
    address: "Playa Hermosa – Punta Mala National Wildlife Refuge",
    phone: "+506 2297 3013",
    email: "zoraida@corcovadofoundation.org",
  },
  biohostel: {
    name: "Biohostel",
    address: "25 meters west of Río Tortuga, El Progreso de Drake",
    phone: "+506 8814 2057",
    email: "info@corcovadofoundation.org",
  },
};

export const stats = {
  childrenEducation: 3000,
  studentsMonthly: 150,
  turtleNests: 10672,
  hatchlingsReleased: 113626,
  treesPlanted: 3364,
  familiesTrained: 53,
  hectaresRestored: 2,
};

export const programs = [
  {
    id: "environmental-education",
    title: "Environmental Education",
    titleEs: "Educación Ambiental",
    description: "Building environmental awareness, local leadership, and community stewardship through hands-on learning.",
    descriptionEs: "Formación de liderazgo local, conciencia ambiental y gestión comunitaria.",
    image: "https://corcovadofoundation.org/wp-content/uploads/2023/12/ED-home-300x300.png",
    href: "/programs/environmental-education",
    hrefEs: "/programas/educacion-ambiental",
  },
  {
    id: "ecosystem-restoration",
    title: "Ecosystem Restoration",
    titleEs: "Restauración de Ecosistemas",
    description: "Reforestation, ecological monitoring, and habitat recovery rooted in the Osa Peninsula.",
    descriptionEs: "Reforestación, monitoreo ecológico y recuperación de hábitats con base comunitaria.",
    image: "https://corcovadofoundation.org/wp-content/uploads/2023/12/ER-home-300x300.png",
    href: "/programs/ecosystem-restoration",
    hrefEs: "/programas/restauracion-ecosistemas",
  },
  {
    id: "climate-solutions",
    title: "Climate Solutions",
    titleEs: "Soluciones Climáticas",
    description: "Nature-based climate action, regenerative agriculture, and resilient land management.",
    descriptionEs: "Acción basada en la naturaleza, agricultura regenerativa y manejo resiliente del territorio.",
    image: "https://corcovadofoundation.org/wp-content/uploads/2023/12/NS-home-300x300.png",
    href: "/programs/climate-solutions",
    hrefEs: "/programas/soluciones-climaticas",
  },
  {
    id: "sea-turtles",
    title: "Sea Turtle Conservation",
    titleEs: "Conservación de Tortugas Marinas",
    description: "Protection and relocation of nests along key nesting beaches on Costa Rica's Pacific coast.",
    descriptionEs: "Protección y reubicación de nidos en playas clave de anidación.",
    image: "https://corcovadofoundation.org/wp-content/themes/bootstrap-4/assets/imgs/tortugas.png",
    href: "/programs/sea-turtles",
    hrefEs: "/programas/tortugas-marinas",
  },
];

export const donationCauses = [
  {
    id: "corcovado-rescue",
    title: "Corcovado National Park Rescue Project",
    titleEs: "Proyecto de Rescate del Parque Nacional Corcovado",
    image: "https://corcovadofoundation.org/wp-content/uploads/2019/09/causa1.jpg",
    href: "https://www.globalgiving.org/projects/corcovado-national-park-rescue-project/",
  },
  {
    id: "education-leaders",
    title: "Creating the Environmental Leaders of the New Millennium",
    titleEs: "Creando los Líderes Ambientales del Nuevo Milenio",
    image: "https://corcovadofoundation.org/wp-content/uploads/2019/09/causa2.jpg",
    href: "https://www.globalgiving.org/projects/environmental-education-program-1/",
  },
  {
    id: "sea-turtle-conservation",
    title: "Sea Turtle Conservation & Environmental Education",
    titleEs: "Conservación de Tortugas Marinas y Educación Ambiental",
    image: "https://corcovadofoundation.org/wp-content/uploads/2019/09/causa3.jpg",
    href: "https://www.globalgiving.org/projects/seaturtle-conservation-and-environmental-education/",
  },
  {
    id: "community-fund",
    title: "Osa Community Support Fund",
    titleEs: "Fondo de Apoyo Comunitario de Osa",
    image: "https://corcovadofoundation.org/wp-content/uploads/2019/09/causa4.jpg",
    href: "https://www.globalgiving.org/projects/osa-community-support-fund/",
  },
  {
    id: "amigos",
    title: "Amigos of Costa Rica",
    titleEs: "Amigos de Costa Rica",
    image: "https://corcovadofoundation.org/wp-content/uploads/2020/02/amigos.jpg",
    href: "https://www.amigosofcostarica.org/affiliates/fundacion-corcovado",
  },
  {
    id: "canada",
    title: "International Conservation Fund of Canada",
    titleEs: "Fondo Internacional de Conservación de Canadá",
    image: "https://corcovadofoundation.org/wp-content/uploads/2020/02/canada.jpg",
    href: "https://interland3.donorperfect.net/weblink/weblink.aspx?name=E920170QE&id=48",
  },
];

export const volunteerPrograms = [
  {
    id: "turtle-punta-mala",
    title: "Sea Turtle Conservation at Punta Mala",
    titleEs: "Conservación de Tortugas Marinas en Punta Mala",
    description: "Support fieldwork, monitoring, and conservation logistics with experienced teams at Punta Mala Wildlife Refuge.",
    descriptionEs: "Apoye el trabajo de campo, monitoreo y logística de conservación con equipos experimentados.",
    href: "/volunteering/sea-turtle-punta-mala",
    hrefEs: "/voluntariado/tortugas-punta-mala",
  },
  {
    id: "turtle-community",
    title: "Sea Turtle Conservation & Eco Community Development",
    titleEs: "Conservación de Tortugas y Desarrollo Eco-Comunitario",
    description: "A combined pathway that connects conservation with community-based action in the Osa Peninsula.",
    descriptionEs: "Una ruta combinada que conecta la conservación con la acción basada en la comunidad.",
    href: "/volunteering/turtle-community",
    hrefEs: "/voluntariado/tortugas-comunidad",
  },
  {
    id: "eco-community",
    title: "Corcovado Eco Community Development",
    titleEs: "Desarrollo Eco-Comunitario Corcovado",
    description: "Work alongside local initiatives focused on environmental education and community resilience.",
    descriptionEs: "Trabaje junto a iniciativas locales enfocadas en educación ambiental y resiliencia comunitaria.",
    href: "/volunteering/eco-community",
    hrefEs: "/voluntariado/eco-comunidad",
  },
];

export const navigation = {
  en: [
    { label: "About Us", href: "/about" },
    { label: "Programs", href: "/programs", children: [
      { label: "Environmental Education", href: "/programs/environmental-education" },
      { label: "Ecosystem Restoration", href: "/programs/ecosystem-restoration" },
      { label: "Climate Solutions", href: "/programs/climate-solutions" },
      { label: "Sea Turtles", href: "/programs/sea-turtles" },
    ]},
    { label: "Our Impact", href: "/impact" },
    { label: "Get Involved", href: "/volunteering", children: [
      { label: "Volunteering", href: "/volunteering" },
      { label: "Sponsors", href: "/sponsors" },
      { label: "Allies", href: "/allies" },
    ]},
    { label: "News", href: "/news" },
    { label: "Contact", href: "/contact" },
  ],
  es: [
    { label: "Nosotros", href: "/es/nosotros" },
    { label: "Programas", href: "/es/programas", children: [
      { label: "Educación Ambiental", href: "/es/programas/educacion-ambiental" },
      { label: "Restauración de Ecosistemas", href: "/es/programas/restauracion-ecosistemas" },
      { label: "Soluciones Climáticas", href: "/es/programas/soluciones-climaticas" },
      { label: "Tortugas Marinas", href: "/es/programas/tortugas-marinas" },
    ]},
    { label: "Impacto", href: "/es/impacto" },
    { label: "Involúcrate", href: "/es/voluntariado", children: [
      { label: "Voluntariado", href: "/es/voluntariado" },
      { label: "Patrocinadores", href: "/es/patrocinadores" },
      { label: "Aliados", href: "/es/aliados" },
    ]},
    { label: "Noticias", href: "/es/noticias" },
    { label: "Contacto", href: "/es/contacto" },
  ],
};

export const impactData = {
  restoration: {
    treesPlanted: 4000,
    monitoringPlots: 5,
    wildlifeIncrease: "300%",
    familyTrees: 500,
    wasteRemoved: 200,
    hatchlingsReleased: 90000,
    mangroveHectares: 13,
  },
  climate: {
    familiesDrake: 53,
    manosCambiadas: 11,
    producersTrained: 30,
    cattleRanchers: 10,
    cattleAcres: 2471,
  },
  education: {
    childrenTotal: 3000,
    studentsMonthly: 150,
    environmentalGroups: 5,
    youthGroups: 2,
    childrenInGroups: 60,
    yearsActive: 18,
  },
  turtles: {
    nestsProtected: 10672,
    hatchlingsReleased: 113626,
    sinceYear: 2006,
  },
};

export const aboutContent = {
  mission: "We protect Costa Rica's natural heritage through conservation, education, ecosystem restoration, and community empowerment.",
  missionEs: "Protegemos el patrimonio natural de Costa Rica mediante conservación, educación, restauración de ecosistemas y empoderamiento comunitario.",
  vision: "Communities leading conservation efforts, committed to biodiversity, resilience, and a sustainable future.",
  visionEs: "Comunidades liderando esfuerzos de conservación, comprometidas con la biodiversidad, la resiliencia y un futuro sostenible.",
  whoWeAre: "We are local conservation leaders dedicated to protecting fragile ecosystems in the Osa Peninsula and beyond, working hand in hand with communities, schools, and partners.",
  whoWeAreEs: "Somos líderes locales de conservación dedicados a proteger ecosistemas frágiles en la Península de Osa y más allá, trabajando junto a comunidades, escuelas y aliados.",
  whatWeDo: "We use education to build environmental leadership, restore habitats through long-term field action, and support sustainable livelihoods that keep conservation viable for the future.",
  whatWeDoEs: "Usamos la educación para formar liderazgo ambiental, restauramos hábitats mediante acción de campo a largo plazo y apoyamos medios de vida sostenibles que mantengan la conservación en el tiempo.",
};
