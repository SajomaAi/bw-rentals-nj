import React, { createContext, useContext, useEffect, useState } from "react";

export type Language = "en" | "es";

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  t: (key: string) => string;
}

const translations: Record<string, { en: string; es: string }> = {
  "brand.name": { en: "BW Rentals", es: "BW Rentals" },
  "brand.region": { en: "NJ", es: "NJ" },
  "brand.tagline": {
    en: "Furnished Corporate & Insurance Housing",
    es: "Viviendas Amuebladas Corporativas y de Seguros",
  },
  "nav.properties": { en: "Properties", es: "Propiedades" },
  "nav.robbinsville": { en: "Robbinsville", es: "Robbinsville" },
  "nav.eastWindsor": { en: "East Windsor", es: "East Windsor" },
  "nav.compare": { en: "Compare", es: "Comparar" },
  "nav.contact": { en: "Contact", es: "Contacto" },

  "hero.eyebrow": {
    en: "Central New Jersey • Direct Owner Leasing",
    es: "Centro de Nueva Jersey • Alquiler Directo con Propietario",
  },
  "hero.title": {
    en: "Vibrant, Move-In Ready Furnished Homes in New Jersey",
    es: "Hogares Amueblados Listos para Mudarse en Nueva Jersey",
  },
  "hero.subtitle": {
    en: "Comfortable 1+ month stays in East Windsor and Robbinsville — near The Peddie School, Princeton & area universities, Six Flags Great Adventure, and Jersey Shore beaches.",
    es: "Estadías cómodas de 1+ meses en East Windsor y Robbinsville — cerca de The Peddie School, Princeton y universidades, Six Flags Great Adventure y las playas de Jersey Shore.",
  },
  "hero.filterLocation": { en: "Location", es: "Ubicación" },
  "hero.allLocations": {
    en: "All Central NJ (East Windsor & Robbinsville)",
    es: "Todo Centro de NJ (East Windsor y Robbinsville)",
  },
  "hero.filterStay": { en: "Stay Length", es: "Duración" },
  "hero.stay1plus": { en: "1+ Months", es: "1+ Meses" },
  "hero.stay3to6": { en: "3–6 Months", es: "3–6 Meses" },
  "hero.stay6to12": { en: "6–12 Months", es: "6–12 Meses" },
  "hero.stay12plus": { en: "12+ Months", es: "12+ Meses" },
  "hero.filterPets": { en: "Pets", es: "Mascotas" },
  "hero.petsAny": { en: "Case-by-Case Basis", es: "Caso por Caso" },
  "hero.petsYes": { en: "Pet-Friendly Home", es: "Acepta Mascotas" },
  "hero.searchBtn": { en: "Explore Homes", es: "Explorar Hogares" },

  "ribbon.furnished": { en: "Fully Furnished", es: "Completamente Amueblado" },
  "ribbon.utilities": { en: "Utilities Included", es: "Servicios Incluidos" },
  "ribbon.corporate": { en: "Corporate Relocation", es: "Reubicación Corporativa" },
  "ribbon.insurance": { en: "Insurance Housing", es: "Vivienda por Seguros" },
  "ribbon.minLease": { en: "1+ Month Stays", es: "Estadías de 1+ Meses" },
  "ribbon.direct": { en: "Direct Owner Support", es: "Trato Directo" },

  "props.breadcrumbHome": { en: "bwrentalsnj.com", es: "bwrentalsnj.com" },
  "props.breadcrumbRegion": {
    en: "Central NJ Furnished Rentals",
    es: "Alquileres Amueblados en el Centro de NJ",
  },
  "props.heading": {
    en: "Featured Furnished Residences in Central NJ",
    es: "Residencias Amuebladas Destacadas en el Centro de NJ",
  },
  "props.subheading": {
    en: "Transparent monthly rates, verified photos, and flexible mid-term to long-term leases with zero marketplace fees.",
    es: "Tarifas mensuales transparentes, fotos verificadas y contratos flexibles de mediano a largo plazo sin comisiones de intermediarios.",
  },
  "props.showing": { en: "Showing", es: "Mostrando" },
  "props.of": { en: "of", es: "de" },
  "props.homes": { en: "residences", es: "residencias" },
  "props.resetFilters": { en: "Show All Homes", es: "Ver Todos los Hogares" },
  "props.from": { en: "Monthly Rate", es: "Tarifa Mensual" },
  "props.perMonth": { en: "/month", es: "/mes" },
  "props.viewDetails": { en: "Show Details", es: "Ver Detalles" },
  "props.inquireNow": { en: "Inquire", es: "Consultar" },
  "props.beds": { en: "Beds", es: "Hab." },
  "props.baths": { en: "Baths", es: "Baños" },
  "props.bath": { en: "Bath", es: "Baño" },
  "props.minStay": { en: "1+ Months", es: "1+ Meses" },
  "props.minStayLabel": { en: "Months Stay", es: "Meses Estadía" },
  "props.photos": { en: "photos", es: "fotos" },

  "why.eyebrow": { en: "Why BW Rentals NJ", es: "Por Qué BW Rentals NJ" },
  "why.title": {
    en: "Designed for Smooth, Stress-Free Extended Stays",
    es: "Diseñado para Estadías Prolongadas sin Estrés",
  },
  "why.card1Title": {
    en: "Insurance & ALE Housing Ready",
    es: "Listo para Vivienda por Seguros (ALE)",
  },
  "why.card1Desc": {
    en: "We work directly with displaced policyholders, insurance adjusters, and relocation coordinators to provide fast move-ins and clear lease documentation.",
    es: "Trabajamos directamente con asegurados, ajustadores de seguros y coordinadores de reubicación para ofrecer mudanzas rápidas con documentación clara.",
  },
  "why.card2Title": {
    en: "Move-In Ready Turnkey Comfort",
    es: "Comodidad Lista para Mudarse",
  },
  "why.card2Desc": {
    en: "Turnkey kitchens, laundry, linens, and utilities already set up — arrive with your suitcase and settle in with zero setup hassle.",
    es: "Cocinas equipadas, lavandería, ropa de cama y servicios ya activos: llegue solo con su maleta e instálese sin complicaciones.",
  },
  "why.card3Title": {
    en: "Near Schools, Universities, Six Flags & Beaches",
    es: "Cerca de Escuelas, Universidades, Six Flags y Playas",
  },
  "why.card3Desc": {
    en: "Minutes from The Peddie School, Princeton University, Rider, TCNJ, Rutgers, Six Flags Great Adventure, Jersey Shore beaches, and direct NYC/Philly transit.",
    es: "A minutos de The Peddie School, Universidad de Princeton, Rider, TCNJ, Rutgers, Six Flags Great Adventure, playas de Jersey Shore y trenes a NYC y Filadelfia.",
  },

  "compare.eyebrow": { en: "Side-by-Side Comparison", es: "Comparación Lado a Lado" },
  "compare.title": {
    en: "Compare East Windsor & Robbinsville",
    es: "Compare East Windsor y Robbinsville",
  },
  "compare.feature": { en: "Feature", es: "Característica" },
  "compare.monthlyRate": { en: "Monthly Rate", es: "Tarifa Mensual" },
  "compare.layout": { en: "Bedrooms & Baths", es: "Habitaciones y Baños" },
  "compare.homeType": { en: "Residence Style", es: "Tipo de Residencia" },
  "compare.utilities": { en: "Utilities Policy", es: "Servicios Incluidos" },
  "compare.pets": { en: "Pet Policy", es: "Política de Mascotas" },
  "compare.outdoor": { en: "Outdoor Space", es: "Espacio Exterior" },
  "compare.lease": { en: "Stay Length", es: "Duración de Estadía" },
  "compare.ownerNote": { en: "Property Note", es: "Nota de la Propiedad" },

  "contact.eyebrow": { en: "Direct Owner Assistance", es: "Atención Directa" },
  "contact.title": {
    en: "Speak Directly with Basilia Azcona",
    es: "Hable Directamente con Basilia Azcona",
  },
  "contact.desc": {
    en: "Have questions about availability, insurance billing, or scheduling a private viewing? Call, message on WhatsApp, or send an inquiry below.",
    es: "¿Tiene preguntas sobre disponibilidad, facturación de seguros o agendar una visita privada? Llame, escriba por WhatsApp o envíe una consulta abajo.",
  },
  "contact.callBtn": { en: "Call 609.638.2850", es: "Llamar 609.638.2850" },
  "contact.whatsappBtn": { en: "WhatsApp", es: "WhatsApp" },
  "contact.emailBtn": { en: "Email Basilia", es: "Enviar Correo" },
  "emailModal.title": { en: "Email Basilia Azcona", es: "Enviar Correo a Basilia Azcona" },
  "emailModal.subtitle": {
    en: "Choose how you would like to send your email",
    es: "Elija cómo desea enviar su correo electrónico",
  },
  "emailModal.addressLabel": { en: "Direct Email", es: "Correo Directo" },
  "emailModal.copy": { en: "Copy Email", es: "Copiar Correo" },
  "emailModal.copied": { en: "Copied!", es: "¡Copiado!" },
  "emailModal.copiedToast": {
    en: "Copied bw_rentals@yahoo.com to clipboard",
    es: "Se copió bw_rentals@yahoo.com al portapapeles",
  },
  "emailModal.composeLabel": { en: "Open & Compose In", es: "Abrir y Redactar En" },
  "emailModal.gmail": { en: "Gmail", es: "Gmail" },
  "emailModal.yahoo": { en: "Yahoo Mail", es: "Yahoo Mail" },
  "emailModal.defaultApp": {
    en: "Open Default Mail App",
    es: "Abrir Aplicación de Correo",
  },
  "emailModal.useForm": {
    en: "Or Send via Inquiry Form Here",
    es: "O Enviar por el Formulario Aquí",
  },
  "emailModal.close": { en: "Close email options", es: "Cerrar opciones de correo" },

  "form.title": { en: "Send an Inquiry", es: "Enviar una Consulta" },
  "form.subtitle": {
    en: "Fast, personal response — usually same day",
    es: "Respuesta rápida y personal — generalmente el mismo día",
  },
  "form.propertyLabel": { en: "Interested Property", es: "Propiedad de Interés" },
  "form.bothProperties": {
    en: "Both East Windsor ($5,500/mo) & Robbinsville ($3,300/mo)",
    es: "Ambas: East Windsor ($5,500/mes) y Robbinsville ($3,300/mes)",
  },
  "form.name": { en: "Full Name", es: "Nombre Completo" },
  "form.namePh": { en: "Your full name", es: "Su nombre completo" },
  "form.email": { en: "Email Address", es: "Correo Electrónico" },
  "form.emailPh": { en: "you@example.com", es: "usted@ejemplo.com" },
  "form.phone": { en: "Phone Number", es: "Teléfono" },
  "form.phonePh": { en: "(609) 555-0199", es: "(609) 555-0199" },
  "form.moveIn": { en: "Desired Move-In Date", es: "Fecha Estimada de Mudanza" },
  "form.stayLength": { en: "Estimated Stay", es: "Duración Estimada" },
  "form.message": { en: "Message / Housing Needs", es: "Mensaje / Necesidades de Vivienda" },
  "form.messagePh": {
    en: "Share your move-in timeline, number of occupants, pets, or corporate/insurance details...",
    es: "Comparta su fecha de mudanza, número de ocupantes, mascotas o detalles corporativos/de seguro...",
  },
  "form.submit": { en: "Send Inquiry", es: "Enviar Consulta" },
  "form.sending": { en: "Sending...", es: "Enviando..." },
  "form.success": {
    en: "Thank you! Your inquiry has been sent to Basilia Azcona. We will respond shortly.",
    es: "¡Gracias! Su consulta fue enviada a Basilia Azcona. Responderemos muy pronto.",
  },
  "form.error": {
    en: "Something went wrong sending the form. Please call 609.638.2850 or email bw_rentals@yahoo.com directly.",
    es: "Hubo un problema al enviar el formulario. Por favor llame al 609.638.2850 o escriba a bw_rentals@yahoo.com.",
  },
  "form.privacyNotice": {
    en: "Privacy Notice: Your contact details are sent securely via Web3Forms solely to respond to your rental inquiry and are never sold or shared for marketing. Email bw_rentals@yahoo.com anytime to request deletion.",
    es: "Aviso de Privacidad: Sus datos de contacto se envían de forma segura mediante Web3Forms únicamente para responder a su consulta de alquiler y nunca se venden ni comparten con fines comerciales. Escriba a bw_rentals@yahoo.com en cualquier momento para solicitar su eliminación.",
  },

  "detail.backHome": { en: "Back to All Residences", es: "Volver a Todas las Residencias" },
  "detail.allPhotos": { en: "View All Photos", es: "Ver Todas las Fotos" },
  "detail.aboutTitle": { en: "About This Residence", es: "Acerca de Esta Residencia" },
  "detail.amenitiesTitle": {
    en: "Included Features & Amenities",
    es: "Características y Comodidades Incluidas",
  },
  "detail.termsTitle": { en: "Lease Terms & Policies", es: "Términos del Contrato y Políticas" },
  "detail.galleryTitle": { en: "Photo Gallery", es: "Galería de Fotos" },
  "detail.otherHome": { en: "Explore Our Other Residence", es: "Explore Nuestra Otra Residencia" },
  "detail.scheduleCall": { en: "Call to Schedule a Tour", es: "Llame para Agendar Visita" },

  "footer.desc": {
    en: "Move-in ready furnished homes in East Windsor and Robbinsville, New Jersey — close to The Peddie School, Princeton & area universities, Six Flags Great Adventure, and Jersey Shore beaches.",
    es: "Hogares amueblados listos para mudarse en East Windsor y Robbinsville, Nueva Jersey — cerca de The Peddie School, Princeton y universidades, Six Flags Great Adventure y las playas de Jersey Shore.",
  },
  "footer.properties": { en: "Residences", es: "Residencias" },
  "footer.contact": { en: "Direct Contact", es: "Contacto Directo" },
  "footer.daily": { en: "Available for inquiries daily", es: "Disponible para consultas todos los días" },
  "footer.rights": {
    en: "© 2026 BW Rentals NJ. All rights reserved.",
    es: "© 2026 BW Rentals NJ. Todos los derechos reservados.",
  },
  "footer.location": { en: "Central New Jersey, USA", es: "Centro de Nueva Jersey, EE. UU." },
  "footer.equalHousingTitle": {
    en: "Equal Housing Opportunity",
    es: "Igualdad de Oportunidades de Vivienda",
  },
  "footer.equalHousingText": {
    en: "BW Rentals NJ complies with the federal Fair Housing Act and the New Jersey Law Against Discrimination (NJLAD). We welcome all qualified applicants regardless of race, color, religion, sex, disability, familial status, national origin, source of lawful income, or any other protected characteristic. Service and assistance animals are accommodated per applicable law.",
    es: "BW Rentals NJ cumple con la Ley Federal de Vivienda Justa y la Ley contra la Discriminación de Nueva Jersey (NJLAD). Damos la bienvenida a todos los solicitantes calificados sin distinción de raza, color, religión, sexo, discapacidad, estado familiar, origen nacional, fuente lícita de ingresos o cualquier otra característica protegida. Los animales de servicio y asistencia se acomodan conforme a la ley aplicable.",
  },
  "footer.disclaimer": {
    en: "Rates, utility terms, pet fees, and availability are subject to change and confirmed solely by written lease agreement. Inquiry data is used only to respond to your housing request; language preference is stored locally in your browser.",
    es: "Las tarifas, términos de servicios, cargos por mascotas y disponibilidad están sujetos a cambios y se confirman únicamente mediante contrato escrito. Los datos de consulta se usan solo para responder su solicitud; la preferencia de idioma se guarda localmente en su navegador.",
  },

  "chat.title": { en: "BW Rentals Assistant", es: "Asistente de BW Rentals" },
  "chat.status": { en: "Instant answers • EN / ES", es: "Respuestas al instante • EN / ES" },
  "chat.welcome": {
    en: "Hi! Ask me about monthly pricing ($5,500 East Windsor / $3,300 Robbinsville), pets, utilities, nearby attractions (Six Flags, beaches, universities, Peddie School), or scheduling a tour.",
    es: "¡Hola! Pregúnteme sobre precios ($5,500 East Windsor / $3,300 Robbinsville), mascotas, servicios, atracciones cercanas (Six Flags, playas, universidades, Peddie School) o cómo agendar una visita.",
  },
  "chat.placeholder": { en: "Ask about pricing, pets, utilities...", es: "Pregunte sobre precios, mascotas, servicios..." },
  "chat.q1": { en: "Compare monthly prices", es: "Comparar precios mensuales" },
  "chat.q2": { en: "What utilities are included?", es: "¿Qué servicios están incluidos?" },
  "chat.q3": { en: "Are pets allowed?", es: "¿Se permiten mascotas?" },
  "chat.q4": { en: "How do I schedule a tour?", es: "¿Cómo agendo una visita?" },
};

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem("bw_rentals_lang");
      if (saved === "en" || saved === "es") return saved;
    } catch {
      /* ignore */
    }
    return "en";
  });

  const setLang = (next: Language) => {
    setLangState(next);
    try {
      localStorage.setItem("bw_rentals_lang", next);
    } catch {
      /* ignore */
    }
  };

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const toggleLang = () => setLang(lang === "en" ? "es" : "en");

  const t = (key: string) => {
    const entry = translations[key];
    if (!entry) return key;
    return entry[lang] ?? entry.en;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}
