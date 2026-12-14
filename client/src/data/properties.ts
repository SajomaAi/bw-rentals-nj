import type { Language } from "@/contexts/LanguageContext";

export interface PropertyData {
  id: "robbinsville" | "east-windsor";
  slug: string;
  priceNumber: number;
  priceFormatted: string;
  beds: number;
  baths: number;
  minMonths: number;
  petFriendly: boolean;
  coverImage: string;
  photos: string[];
  copy: Record<
    Language,
    {
      town: string;
      state: string;
      title: string;
      shortTitle: string;
      typeLabel: string;
      badgePrimary: string;
      badgeSecondary: string;
      availabilityBadge: string;
      summary: string;
      description: string[];
      highlights: string[];
      amenities: string[];
      utilitiesShort: string;
      utilitiesDetail: string;
      petsShort: string;
      petsDetail: string;
      outdoorShort: string;
      leaseShort: string;
      leaseDetail: string;
      ownerNote: string;
      commuteHighlights: string[];
    }
  >;
}

export const HERO_IMAGE_URL =
  "/images/hero-nj.webp";

export const CONTACT_INFO = {
  ownerName: "Basilia Azcona",
  phoneDisplay: "609.638.2850",
  phoneTel: "6096382850",
  whatsappUrl: "https://wa.me/16096382850",
  email: "bw_rentals@yahoo.com",
  web3formsKey: "57cab8ef-de49-4219-9218-ee6257ebc8f6",
};

const ROBBINSVILLE_PHOTOS = [
  "/images/robbinsville/living-dining.webp",
  "/images/robbinsville/kitchen.webp",
  "/images/robbinsville/bedroom.webp",
  "/images/robbinsville/bathroom.webp",
  "/images/robbinsville/office.webp",
];

const EAST_WINDSOR_PHOTOS = [
  "https://d2xsxph8kpxj0f.cloudfront.net/310419663031234260/bk4QTowmapwh8mCq6YzZho/photo_AQAD5AtrG7ujmEV9_faaa22a1.jpg",
  "https://d2xsxph8kpxj0f.cloudfront.net/310419663031234260/bk4QTowmapwh8mCq6YzZho/photo_AQAD7wtrG7ujmEV-_929d6b96.jpg",
  "https://d2xsxph8kpxj0f.cloudfront.net/310419663031234260/bk4QTowmapwh8mCq6YzZho/photo_AQAD9wtrG7ujmEV-_d7675170.jpg",
  "https://d2xsxph8kpxj0f.cloudfront.net/310419663031234260/bk4QTowmapwh8mCq6YzZho/photo_AQAD6AtrG7ujmEV-_2b392510.jpg",
  "https://d2xsxph8kpxj0f.cloudfront.net/310419663031234260/bk4QTowmapwh8mCq6YzZho/photo_AQAD9QtrG7ujmEV-_6f76ac59.jpg",
  "https://d2xsxph8kpxj0f.cloudfront.net/310419663031234260/bk4QTowmapwh8mCq6YzZho/photo_AQAD8QtrG7ujmEV-_abe9910c.jpg",
  "https://d2xsxph8kpxj0f.cloudfront.net/310419663031234260/bk4QTowmapwh8mCq6YzZho/photo_AQAD8gtrG7ujmEV-_78125f53.jpg",
  "https://d2xsxph8kpxj0f.cloudfront.net/310419663031234260/bk4QTowmapwh8mCq6YzZho/photo_AQAD9AtrG7ujmEV-_aaa498b6.jpg",
  "https://d2xsxph8kpxj0f.cloudfront.net/310419663031234260/bk4QTowmapwh8mCq6YzZho/photo_AQAD7gtrG7ujmEV-_2a0365a5.jpg",
  "https://d2xsxph8kpxj0f.cloudfront.net/310419663031234260/bk4QTowmapwh8mCq6YzZho/photo_AQAD7AtrG7ujmEV-_a09afd12.jpg",
  "https://d2xsxph8kpxj0f.cloudfront.net/310419663031234260/bk4QTowmapwh8mCq6YzZho/photo_AQAD7QtrG7ujmEV-_c22f53b4.jpg",
  "https://d2xsxph8kpxj0f.cloudfront.net/310419663031234260/bk4QTowmapwh8mCq6YzZho/photo_AQAD5wtrG7ujmEV-_d7aa2113.jpg",
  "https://d2xsxph8kpxj0f.cloudfront.net/310419663031234260/bk4QTowmapwh8mCq6YzZho/photo_AQAD6gtrG7ujmEV-_b60ca5cb.jpg",
  "https://d2xsxph8kpxj0f.cloudfront.net/310419663031234260/bk4QTowmapwh8mCq6YzZho/photo_AQAD6wtrG7ujmEV-_08e8e95b.jpg",
  "https://d2xsxph8kpxj0f.cloudfront.net/310419663031234260/bk4QTowmapwh8mCq6YzZho/photo_AQAD6QtrG7ujmEV-_29dc669b.jpg",
  "https://d2xsxph8kpxj0f.cloudfront.net/310419663031234260/bk4QTowmapwh8mCq6YzZho/photo_AQAD8AtrG7ujmEV-_df94e95d.jpg",
  "https://d2xsxph8kpxj0f.cloudfront.net/310419663031234260/bk4QTowmapwh8mCq6YzZho/photo_AQAD8wtrG7ujmEV-_af3f2789.jpg",
  "https://d2xsxph8kpxj0f.cloudfront.net/310419663031234260/bk4QTowmapwh8mCq6YzZho/photo_AQAD5QtrG7ujmEV-_846c0bca.jpg",
  "https://d2xsxph8kpxj0f.cloudfront.net/310419663031234260/bk4QTowmapwh8mCq6YzZho/photo_AQAD9gtrG7ujmEV-_7070b2a8.jpg",
  "https://d2xsxph8kpxj0f.cloudfront.net/310419663031234260/bk4QTowmapwh8mCq6YzZho/photo_AQAD5gtrG7ujmEV-_3c9ef5c8.jpg",
];

export const PROPERTIES: PropertyData[] = [
  {
    id: "east-windsor",
    slug: "/east-windsor",
    priceNumber: 5500,
    priceFormatted: "$5,500",
    beds: 3,
    baths: 2,
    minMonths: 1,
    petFriendly: true,
    coverImage: EAST_WINDSOR_PHOTOS[0],
    photos: EAST_WINDSOR_PHOTOS,
    copy: {
      en: {
        town: "East Windsor",
        state: "NJ",
        title: "Modern 3-Bedroom Furnished Home with Fenced Yard in East Windsor",
        shortTitle: "East Windsor Residence",
        typeLabel: "Private Single-Family Home • East Windsor, NJ",
        badgePrimary: "Pet-Friendly Home",
        badgeSecondary: "Fenced Yard & Deck",
        availabilityBadge: "Accepting Inquiries",
        summary:
          "A bright, standalone 3-bedroom, 2-bath furnished single-family home (no other occupants on-site) featuring a modern white shaker kitchen with black quartz counters, cozy fireplace living room, private fenced backyard with dining deck, and pet-friendly terms.",
        description: [
          "Designed to feel like home from day one, this private standalone 3-bedroom, 2-bath single-family home in East Windsor blends modern farmhouse style with everyday residential comfort — with no other occupants on the property.",
          "Cook comfortably in the updated kitchen featuring white shaker cabinets, sleek black quartz countertops, subway tile backsplash, and a farmhouse sink. Unwind by the living room fireplace or step onto the spacious outdoor deck overlooking a large privacy-fenced backyard.",
          "Thoughtfully stocked with hardwood-style flooring throughout, in-home washer & dryer, linens, iron, hair dryer, and a Ring doorbell security system — minutes from The Peddie School, Princeton University, Six Flags Great Adventure, and an easy drive to Jersey Shore beaches.",
        ],
        highlights: [
          "Standalone private home (no other occupants)",
          "Modern white shaker & black quartz kitchen",
          "Large fenced backyard & outdoor dining deck",
          "Pets welcome ($300–$500/mo)",
        ],
        amenities: [
          "3 Spacious Furnished Bedrooms",
          "2 Full Bathrooms",
          "Private Standalone Home — No Other Occupants",
          "Modern Kitchen — White Shaker Cabinets",
          "Black Quartz Countertops & Farmhouse Sink",
          "Classic Subway Tile Backsplash",
          "Inviting Living Room with Fireplace",
          "Large Privacy-Fenced Backyard",
          "Outdoor Deck with Patio Dining",
          "Hardwood-Style Flooring Throughout",
          "Washer & Dryer Included",
          "Fresh Linens, Iron & Hair Dryer Provided",
          "Ring Doorbell Security System",
          "Utilities Included (up to $300/mo cap)",
          "Pets Welcome (1–4 Pets)",
        ],
        utilitiesShort: "Included up to $300/mo",
        utilitiesDetail:
          "Utilities are landlord-paid up to a $300/month cap, with any overage paid by the tenant.",
        petsShort: "Pets welcome ($300–$500/mo)",
        petsDetail:
          "Pets are welcome on a case-by-case basis ($300/month for 1–2 pets or $500/month for 3–4 pets) with a large privacy-fenced backyard. Service animals and assistance animals are accommodated in accordance with applicable federal and New Jersey law.",
        outdoorShort: "Large privacy-fenced backyard + outdoor dining deck",
        leaseShort: "1+ Months",
        leaseDetail:
          "Flexible 1+ month stays; mid-term and extended long-term corporate or insurance housing stays are warmly accommodated.",
        ownerNote:
          "Standalone private single-family home with no other occupants on-site — completely separate residence from our Robbinsville property.",
        commuteHighlights: [
          "5 min to The Peddie School & Downtown Hightstown",
          "5 min to NJ Turnpike (Exit 8) & Route 130",
          "12–15 min to Princeton University & Princeton Junction NJ Transit",
          "20 min to Six Flags Great Adventure & easy access to Rider, TCNJ & Rutgers",
          "35–40 min to Jersey Shore Beaches (Belmar, Asbury Park & Point Pleasant)",
        ],
      },
      es: {
        town: "East Windsor",
        state: "NJ",
        title: "Casa Moderna Amueblada de 3 Habitaciones con Patio Cercado en East Windsor",
        shortTitle: "Residencia en East Windsor",
        typeLabel: "Casa Unifamiliar Privada • East Windsor, NJ",
        badgePrimary: "Acepta Mascotas",
        badgeSecondary: "Patio Cercado y Terraza",
        availabilityBadge: "Aceptando Consultas",
        summary:
          "Luminosa casa unifamiliar independiente de 3 habitaciones y 2 baños (sin otros ocupantes) con cocina moderna blanca y cuarzo negro, sala con chimenea, amplio patio cercado con terraza para cenar y política amigable con mascotas.",
        description: [
          "Diseñada para sentirse como en casa desde el primer día, esta casa unifamiliar privada e independiente de 3 habitaciones y 2 baños en East Windsor combina estilo moderno con total comodidad residencial, sin otros ocupantes en la propiedad.",
          "Cocine con gusto en la cocina renovada con gabinetes shaker blancos, encimeras de cuarzo negro, azulejos subway y fregadero estilo granja. Relájese junto a la chimenea o disfrute de la terraza exterior con vista a un gran patio privado cercado.",
          "Equipada con pisos estilo madera en toda la casa, lavadora y secadora, ropa de cama, plancha, secador de cabello y timbre inteligente Ring — a minutos de The Peddie School, Universidad de Princeton, Six Flags Great Adventure y las playas de Jersey Shore.",
        ],
        highlights: [
          "Casa privada independiente (sin otros ocupantes)",
          "Cocina moderna blanca con cuarzo negro",
          "Gran patio cercado y terraza exterior",
          "Mascotas bienvenidas ($300–$500/mes)",
        ],
        amenities: [
          "3 Amplias Habitaciones Amuebladas",
          "2 Baños Completos",
          "Casa Privada Independiente — Sin Otros Ocupantes",
          "Cocina Moderna — Gabinetes Shaker Blancos",
          "Encimeras de Cuarzo Negro y Fregadero Granja",
          "Salpicadero Clásico de Azulejos Subway",
          "Acogedora Sala de Estar con Chimenea",
          "Gran Patio Trasero con Cerca de Privacidad",
          "Terraza Exterior con Comedor de Patio",
          "Pisos Estilo Madera en Toda la Casa",
          "Lavadora y Secadora Incluidas",
          "Ropa de Cama, Plancha y Secador Provistos",
          "Sistema de Seguridad Ring Doorbell",
          "Servicios Incluidos (límite de $300/mes)",
          "Mascotas Bienvenidas (1–4 Mascotas)",
        ],
        utilitiesShort: "Incluidos hasta $300/mes",
        utilitiesDetail:
          "Los servicios públicos son pagados por el propietario hasta un límite de $300/mes; cualquier excedente corre por cuenta del inquilino.",
        petsShort: "Mascotas bienvenidas ($300–$500/mes)",
        petsDetail:
          "Mascotas bienvenidas caso por caso ($300/mes para 1–2 mascotas o $500/mes para 3–4 mascotas) con gran patio privado cercado. Los animales de servicio y asistencia se acomodan conforme a las leyes federales y de Nueva Jersey aplicables.",
        outdoorShort: "Gran patio privado cercado + terraza con comedor",
        leaseShort: "1+ Meses",
        leaseDetail:
          "Estadías flexibles de 1+ meses; se aceptan con gusto estadías de mediano y largo plazo para empresas y seguros.",
        ownerNote:
          "Casa unifamiliar privada independiente sin otros ocupantes en la propiedad — residencia completamente separada de nuestra propiedad en Robbinsville.",
        commuteHighlights: [
          "5 min a The Peddie School y el centro de Hightstown",
          "5 min a NJ Turnpike (Salida 8) y Ruta 130",
          "12–15 min a la Universidad de Princeton y estación Princeton Junction",
          "20 min a Six Flags Great Adventure y acceso a Rider, TCNJ y Rutgers",
          "35–40 min a las playas de Jersey Shore (Belmar, Asbury Park y Point Pleasant)",
        ],
      },
    },
  },
  {
    id: "robbinsville",
    slug: "/robbinsville",
    priceNumber: 3300,
    priceFormatted: "$3,300",
    beds: 2,
    baths: 1,
    minMonths: 1,
    petFriendly: false,
    coverImage: ROBBINSVILLE_PHOTOS[0],
    photos: ROBBINSVILLE_PHOTOS,
    copy: {
      en: {
        town: "Robbinsville",
        state: "NJ",
        title: "Private Furnished 2-Bedroom Suite in Robbinsville",
        shortTitle: "Robbinsville Private Suite",
        typeLabel: "Private Lower-Level Suite • Robbinsville, NJ",
        badgePrimary: "All Utilities Included",
        badgeSecondary: "Private Entrance",
        availabilityBadge: "Accepting Inquiries",
        summary:
          "A spacious, move-in ready furnished 2-bedroom, 1-bath lower-level suite featuring a private entrance, full kitchen, laundry access, and uncapped utilities for effortless mid-term or long-term living.",
        description: [
          "Tucked into one of Mercer County's most sought-after residential communities, this thoughtfully furnished lower-level suite delivers privacy, simplicity, and predictable monthly expenses.",
          "Enjoy your own separate private entrance, a dedicated full kitchen with generous counter space, comfortable living area, and convenient laundry access — all backed by fully included utilities with no monthly cap.",
          "Well suited for corporate relocations, temporary insurance housing, and extended Central New Jersey stays seeking a move-in ready residence with flexible stays of 1+ months.",
        ],
        highlights: [
          "Private separate entrance",
          "Own full kitchen & laundry access",
          "Utilities 100% included (no cap)",
          "Flexible 1+ month stays",
        ],
        amenities: [
          "2 Comfortable Furnished Bedrooms",
          "1 Full Private Bathroom with Walk-In Tiled Glass Shower",
          "Dedicated Private Entrance",
          "Full Private Kitchen with Stainless Steel Appliances",
          "Dedicated Home Office with Built-In Library",
          "Convenient Laundry Access",
          "Utilities Fully Included — No Cap",
          "Spacious Open-Concept Living & Dining Area",
          "Move-In Ready for Mid- & Long-Term Stays",
          "Peaceful Residential Robbinsville Neighborhood",
          "Easy Access to NJ Turnpike, I-195 & Princeton",
        ],
        utilitiesShort: "100% included (no cap)",
        utilitiesDetail:
          "All utilities are fully included in the $3,300/month rent with no utility cap — simple, all-in monthly budgeting.",
        petsShort: "No pets allowed",
        petsDetail:
          "No pets are allowed at the Robbinsville suite (service animals and assistance animals are accommodated in accordance with applicable federal and New Jersey law). Traveling with pets? Check out our pet-friendly East Windsor single-family home.",
        outdoorShort: "Interior suite (no yard or pool access)",
        leaseShort: "1+ Months (flexible month-to-month)",
        leaseDetail:
          "Flexible 1+ month stays available, with month-to-month extensions and longer-term corporate or insurance leases accommodated.",
        ownerNote:
          "Private lower-level suite (separate property from our East Windsor house); the owner resides upstairs. No yard or pool access, and no pets allowed.",
        commuteHighlights: [
          "10 min to NJ Turnpike (Exit 7A), I-195 & The Peddie School",
          "15 min to Hamilton NJ Transit Station (direct trains to NYC)",
          "15–20 min to Six Flags Great Adventure",
          "18 min to Princeton University, Rider University & TCNJ (easy Rutgers access)",
          "35–40 min to Jersey Shore Beaches",
        ],
      },
      es: {
        town: "Robbinsville",
        state: "NJ",
        title: "Suite Privada Amueblada de 2 Habitaciones en Robbinsville",
        shortTitle: "Suite Privada en Robbinsville",
        typeLabel: "Suite Privada Planta Baja • Robbinsville, NJ",
        badgePrimary: "Servicios 100% Incluidos",
        badgeSecondary: "Entrada Privada",
        availabilityBadge: "Aceptando Consultas",
        summary:
          "Una amplia suite amueblada de 2 habitaciones y 1 baño lista para mudarse, con entrada privada, cocina propia, acceso a lavandería y todos los servicios incluidos sin límite mensual.",
        description: [
          "Ubicada en una de las comunidades residenciales más apreciadas del condado de Mercer, esta suite amueblada en planta baja ofrece privacidad, comodidad y gastos mensuales totalmente predecibles.",
          "Disfrute de su propia entrada privada independiente, cocina completa equipada con amplias encimeras, cómoda sala de estar y acceso a lavandería — con todos los servicios incluidos sin límite mensual.",
          "Adecuada para reubicaciones corporativas, alojamiento temporal por seguros y estadías prolongadas en el centro de Nueva Jersey, con estadías flexibles de 1+ meses.",
        ],
        highlights: [
          "Entrada privada independiente",
          "Cocina propia completa y lavandería",
          "Servicios 100% incluidos (sin límite)",
          "Estadías flexibles de 1+ meses",
        ],
        amenities: [
          "2 Cómodas Habitaciones Amuebladas",
          "1 Baño Completo Privado con Ducha de Vidrio y Azulejos",
          "Entrada Privada Independiente",
          "Cocina Privada Completa con Electrodomésticos de Acero Inoxidable",
          "Oficina Privada en Casa con Biblioteca Empotrada",
          "Acceso Cómodo a Lavandería",
          "Servicios Públicos Totalmente Incluidos — Sin Límite",
          "Amplia Sala de Estar y Comedor de Concepto Abierto",
          "Lista para Mudarse — Mediano y Largo Plazo",
          "Vecindario Residencial Tranquilo en Robbinsville",
          "Acceso Rápido a NJ Turnpike, I-195 y Princeton",
        ],
        utilitiesShort: "100% incluidos (sin límite)",
        utilitiesDetail:
          "Todos los servicios están completamente incluidos en la renta de $3,300/mes sin tope mensual — presupuesto claro sin sorpresas.",
        petsShort: "No se permiten mascotas",
        petsDetail:
          "No se permiten mascotas en la suite de Robbinsville (los animales de servicio y asistencia se acomodan conforme a las leyes federales y de Nueva Jersey aplicables). ¿Viaja con mascotas? Vea nuestra casa unifamiliar en East Windsor.",
        outdoorShort: "Suite interior (sin acceso a patio ni piscina)",
        leaseShort: "1+ Meses (flexible mes a mes)",
        leaseDetail:
          "Estadías flexibles de 1+ meses disponibles, con extensiones mes a mes y contratos más largos para empresas o seguros.",
        ownerNote:
          "Suite privada en planta baja (propiedad separada de nuestra casa en East Windsor); el propietario reside en la planta superior. Sin acceso al patio ni a la piscina, y no se permiten mascotas.",
        commuteHighlights: [
          "10 min a NJ Turnpike (Salida 7A), I-195 y The Peddie School",
          "15 min a la estación Hamilton NJ Transit (trenes directos a NYC)",
          "15–20 min a Six Flags Great Adventure",
          "18 min a la Universidad de Princeton, Rider y TCNJ (fácil acceso a Rutgers)",
          "35–40 min a las playas de Jersey Shore",
        ],
      },
    },
  },
];

export function getPropertyById(id: string): PropertyData | undefined {
  return PROPERTIES.find((p) => p.id === id);
}
