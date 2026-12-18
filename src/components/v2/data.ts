// Contenido de la home (rediseño 2027). Los textos son los de la web actual.

export const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH || ''}${path}`;

export const CONTACT = {
    phone: '649 560 080',
    phoneHref: 'tel:+34649560080',
    whatsapp: 'https://wa.me/34649560080',
    email: 'hurtado.nutriemocion@gmail.com',
    review: 'https://g.page/r/CX4-yrDXL_VYEBE/review',
};

export const NAV_LINKS = [
    { href: '#conoceme', label: 'Conóceme' },
    { href: '#metodo', label: 'Método' },
    { href: '#consejos', label: 'Consejos' },
    { href: '#formacion', label: 'Formación' },
    { href: '#faq', label: 'Preguntas' },
];

export const HIGHLIGHTS = [
    { value: '15 días', strong: 'Entre revisión y revisión.', text: 'Nunca vas por tu cuenta.' },
    { value: '0', strong: 'Alimentos especiales.', text: 'Todo es fácil de conseguir y preparar.' },
    { value: '7', strong: 'Títulos y certificados', text: 'en el mundo de la nutrición.' },
    { value: '100%', strong: 'A distancia.', text: 'Por llamada o videollamada, a tu horario.' },
];

export type ServiceIcon = 'heart' | 'clock' | 'bulb' | 'menu' | 'target' | 'tag';

export const SERVICES: { title: string; text: string; icon: ServiceIcon; tone: 'dark' | 'mint' | 'cream' | 'green' }[] = [
    {
        title: 'Cerca de ti.',
        text: 'Estaré contigo en cada paso del camino, ofreciéndote apoyo constante y revisiones quincenales para resolver tus dudas.',
        icon: 'heart',
        tone: 'dark',
    },
    {
        title: 'Adaptado a tu ritmo.',
        text: 'Nos reuniremos mediante llamada o videollamada, ajustándonos a tus horarios y necesidades.',
        icon: 'clock',
        tone: 'mint',
    },
    {
        title: 'Educación nutricional.',
        text: 'Aprenderás a tomar decisiones saludables y sostenibles, entendiendo cómo mejorar tu alimentación de forma práctica.',
        icon: 'bulb',
        tone: 'cream',
    },
    {
        title: 'Menús sencillos.',
        text: 'Te proporcionaré menús con alimentos fáciles de conseguir y preparar.',
        icon: 'menu',
        tone: 'cream',
    },
    {
        title: 'Seguimiento personalizado.',
        text: 'Recibirás un plan adaptado a tus necesidades y objetivos, con ajustes constantes para garantizar tu éxito.',
        icon: 'target',
        tone: 'mint',
    },
    {
        title: 'Accesible para todos.',
        text: 'Cuidar de tu salud y bienestar nunca fue tan fácil. Ofrezco precios asequibles para que invertir en ti sea siempre una opción.',
        icon: 'tag',
        tone: 'green',
    },
];

export const TIPS = [
    'Tu bienestar es la mejor inversión que puedes hacer.',
    'No se trata de ser perfecto, sino de ser constante.',
    'Cada día es una nueva oportunidad para mejorar.',
    'Cuidar de ti mismo no es un lujo, es una necesidad.',
    'La clave del éxito está en los hábitos que construyes.',
    'El cambio comienza con un pequeño paso. ¡Atrévete a darlo hoy!',
];

export const DIPLOMAS: { src: string; title: string; issuer: string }[] = [
    { src: '/files/DIPLOMAS_page-0001.jpg', title: 'Salud, Nutrición y Dietética', issuer: 'PUE · Proyecto Universidad Empresa' },
    { src: '/files/DIPLOMAS_page-0002.jpg', title: 'Diplomado en Psicología Positiva', issuer: 'Euroinnova Business School · CEU' },
    { src: '/files/DIPLOMAS_page-0003.jpg', title: 'Técnico Profesional en Dietética y Nutrición', issuer: 'Euroinnova Formación' },
    { src: '/files/DIPLOMAS_page-0004.jpg', title: 'Especialista en Psicología del Éxito', issuer: 'Euroinnova Formación' },
    { src: '/files/DIPLOMAS_page-0005.jpg', title: 'Coaching con PNL e Inteligencia Emocional', issuer: 'Euroinnova Formación' },
    { src: '/files/DIPLOMAS_page-0006.jpg', title: 'Coach Nutricional', issuer: 'Universidad Antonio de Nebrija' },
    {
        src: '/files/DIPLOMAS_page-0007.jpg',
        title: 'Psiconutrición aplicada a los trastornos de la conducta alimentaria',
        issuer: 'UTAMED · Universidad Tecnológica Atlántico-Mediterráneo',
    },
];

export const FAQS = [
    {
        q: '¿Cómo funcionan las sesiones?',
        a: 'Las sesiones se realizan por videollamada o llamada telefónica, adaptándonos a tu horario.',
    },
    {
        q: '¿Qué incluye el seguimiento personalizado?',
        a: 'Incluye revisiones quincenales, ajustes en el plan y resolución de dudas.',
    },
    {
        q: '¿Qué pasa si no puedo asistir a una sesión programada?',
        a: 'Si no puedes asistir, avísame con tiempo y buscaremos un nuevo horario que se ajuste a tus necesidades.',
    },
    {
        q: '¿Qué tipo de soporte recibiré entre sesiones?',
        a: 'Tendrás acceso a soporte por correo electrónico o WhatsApp para resolver dudas rápidas o recibir motivación adicional.',
    },
    {
        q: '¿Los planes incluyen recetas personalizadas?',
        a: 'Sí, los planes incluyen menús y recetas adaptados a tus gustos, necesidades y objetivos.',
    },
    {
        q: '¿Es necesario comprar alimentos especiales?',
        a: 'No, los menús están diseñados con alimentos fáciles de conseguir y preparar.',
    },
];
