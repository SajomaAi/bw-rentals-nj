import { CONTACT_INFO } from "@/data/properties";
import type { Language } from "@/contexts/LanguageContext";

export function getAssistantReply(query: string, lang: Language): string {
  const q = query.toLowerCase();

  const mentionsRobb = /robbinsville|suite|lower|2 bed|3,?300/.test(q);
  const mentionsEW = /east windsor|windsor|house|family|3 bed|5,?500|yard|deck|fireplace/.test(q);

  if (/price|cost|rent|how much|rate|precio|costo|renta|cuanto|cuánto|tarifa/.test(q)) {
    if (mentionsRobb && !mentionsEW) {
      return lang === "en"
        ? "Our Robbinsville furnished 2-bed / 1-bath private suite is **$3,300/month** with all utilities 100% included (no cap) and flexible 1+ month stays."
        : "Nuestra suite privada amueblada en Robbinsville (2 hab. / 1 baño) cuesta **$3,300/mes** con todos los servicios 100% incluidos (sin límite) y estadías flexibles de 1+ meses.";
    }
    if (mentionsEW && !mentionsRobb) {
      return lang === "en"
        ? "Our East Windsor furnished 3-bed / 2-bath home with fenced backyard & deck is **$5,500/month**, including utilities up to $300/month and flexible 1+ month stays."
        : "Nuestra casa amueblada en East Windsor (3 hab. / 2 baños) con patio cercado y terraza cuesta **$5,500/mes**, con servicios incluidos hasta $300/mes y estadías flexibles de 1+ meses.";
    }
    return lang === "en"
      ? "Here are our current monthly rates (two separate Central NJ properties):\n• East Windsor (3 Bed / 2 Bath standalone home with fenced yard): **$5,500/month** — utilities included up to $300/mo.\n• Robbinsville (2 Bed / 1 Bath private lower-level suite): **$3,300/month** — utilities 100% included (no cap).\nBoth offer flexible stays of **1+ months**."
      : "Estas son nuestras tarifas mensuales actuales (dos propiedades separadas en el centro de NJ):\n• East Windsor (casa independiente 3 hab. / 2 baños con patio cercado): **$5,500/mes** — servicios incluidos hasta $300/mes.\n• Robbinsville (suite privada en planta baja 2 hab. / 1 baño): **$3,300/mes** — servicios 100% incluidos (sin límite).\nAmbas ofrecen estadías flexibles de **1+ meses**.";
  }

  if (/utilit|electric|water|gas|wifi|internet|servicio|luz|agua/.test(q)) {
    return lang === "en"
      ? "Utility coverage by property:\n• East Windsor ($5,500/mo): Utilities are **landlord-paid up to $300/month** (any overage is paid by the tenant).\n• Robbinsville ($3,300/mo): Utilities are **100% included with no cap**."
      : "Cobertura de servicios por propiedad:\n• East Windsor ($5,500/mes): Servicios **pagados por el propietario hasta $300/mes** (el excedente lo paga el inquilino).\n• Robbinsville ($3,300/mes): Servicios **100% incluidos sin límite**.";
  }

  if (/pet|dog|cat|animal|mascota|perro|gato/.test(q)) {
    return lang === "en"
      ? "Pet policy:\n• East Windsor ($5,500/mo) welcomes pets on a **case-by-case basis** with a large fenced backyard — **$300/month for 1–2 pets** or **$500/month for 3–4 pets**.\n• Robbinsville ($3,300/mo): **No pets allowed.**\nService and assistance animals are accommodated per applicable federal and NJ law."
      : "Política de mascotas:\n• East Windsor ($5,500/mes) acepta mascotas **caso por caso** con gran patio cercado — **$300/mes para 1–2 mascotas** o **$500/mes para 3–4 mascotas**.\n• Robbinsville ($3,300/mes): **No se permiten mascotas.**\nLos animales de servicio y asistencia se acomodan conforme a la ley federal y de NJ aplicable.";
  }

  if (/six flags|beach|shore|peddie|universit|princeton|rider|rutgers|tcnj|school|near|around|close to|attraction|things to do|location|playa|escuela|universidad|cerca|ubicaci/.test(q)) {
    return lang === "en"
      ? "Both East Windsor and Robbinsville are right in the heart of Central NJ:\n• **The Peddie School** (5–10 min)\n• **Universities:** Princeton University, Rider University, TCNJ & easy access to Rutgers (15–25 min)\n• **Six Flags Great Adventure** (15–20 min)\n• **Jersey Shore Beaches** — Belmar, Asbury Park & Point Pleasant (35–40 min)\n• **NJ Turnpike & NJ Transit** to NYC and Philadelphia (5–15 min)"
      : "Tanto East Windsor como Robbinsville están en el corazón del centro de NJ:\n• **The Peddie School** (5–10 min)\n• **Universidades:** Universidad de Princeton, Rider, TCNJ y fácil acceso a Rutgers (15–25 min)\n• **Six Flags Great Adventure** (15–20 min)\n• **Playas de Jersey Shore** — Belmar, Asbury Park y Point Pleasant (35–40 min)\n• **NJ Turnpike y NJ Transit** a NYC y Filadelfia (5–15 min)";
  }

  if (/tour|visit|view|contact|call|phone|email|whatsapp|schedule|contacto|visita|llamar|teléfono|correo|agendar/.test(q)) {
    return lang === "en"
      ? `You can reach ${CONTACT_INFO.ownerName} directly:\n• Phone: ${CONTACT_INFO.phoneDisplay}\n• Email: ${CONTACT_INFO.email}\n• Or send a message through the inquiry form on the page to schedule a private viewing.`
      : `Puede comunicarse directamente con ${CONTACT_INFO.ownerName}:\n• Teléfono: ${CONTACT_INFO.phoneDisplay}\n• Correo: ${CONTACT_INFO.email}\n• O enviar el formulario de consulta en la página para agendar una visita privada.`;
  }

  if (/lease|minimum|month|term|insurance|corporate|contrato|mínimo|seguro|corporativ/.test(q)) {
    return lang === "en"
      ? "Both homes offer flexible stays of **1+ months** and welcome mid-term or long-term corporate relocations and insurance housing placements."
      : "Ambas propiedades ofrecen estadías flexibles de **1+ meses** y son ideales para reubicación corporativa y vivienda por seguros.";
  }

  if (mentionsRobb) {
    return lang === "en"
      ? "Robbinsville ($3,300/month): 2 Beds / 1 Bath private furnished lower-level suite (separate property from East Windsor) with private entrance, full kitchen, home office, laundry access, and 100% included utilities (no cap). Owner resides upstairs; no yard or pool access, and no pets allowed (service/assistance animals accommodated per law)."
      : "Robbinsville ($3,300/mes): Suite privada amueblada en planta baja de 2 hab. / 1 baño (propiedad separada de East Windsor) con entrada privada, cocina completa, oficina en casa, lavandería y servicios 100% incluidos (sin límite). El propietario vive arriba; sin acceso a patio ni piscina, y no se permiten mascotas (animales de servicio/asistencia conforme a la ley).";
  }

  if (mentionsEW) {
    return lang === "en"
      ? "East Windsor ($5,500/month): Standalone private 3 Beds / 2 Baths furnished single-family home with no other occupants on-site (completely separate property from Robbinsville). Features a modern white shaker kitchen with black quartz counters, fireplace, large fenced backyard & dining deck, washer/dryer, Ring security, utilities included up to $300/mo, and pets welcome ($300–$500/mo)."
      : "East Windsor ($5,500/mes): Casa unifamiliar privada independiente de 3 hab. / 2 baños sin otros ocupantes en la propiedad (propiedad completamente separada de Robbinsville). Incluye cocina moderna blanca con cuarzo negro, chimenea, gran patio cercado con terraza, lavadora/secadora, Ring, servicios incluidos hasta $300/mes y mascotas bienvenidas ($300–$500/mes).";
  }

  return lang === "en"
    ? `We offer two separate fully furnished Central NJ homes:\n• East Windsor (3 Bed / 2 Bath standalone home): $5,500/month\n• Robbinsville (2 Bed / 1 Bath private suite): $3,300/month\nAsk about pets, utilities, nearby attractions (Peddie School, universities, Six Flags, beaches), or call Basilia at ${CONTACT_INFO.phoneDisplay}!`
    : `Ofrecemos dos hogares separados completamente amueblados en el centro de NJ:\n• East Windsor (casa independiente 3 hab. / 2 baños): $5,500/mes\n• Robbinsville (suite privada 2 hab. / 1 baño): $3,300/mes\nPregunte sobre mascotas, servicios, atracciones cercanas (Peddie School, universidades, Six Flags, playas) o llame a Basilia al ${CONTACT_INFO.phoneDisplay}.`;
}
