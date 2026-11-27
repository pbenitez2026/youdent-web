import type { ContactIntent } from "./clinic";

export type Treatment = {
  id: ContactIntent; slug: string; name: string; category: string; title: string;
  description: string; assessment: string; expectation: string; specialist?: string;
  image: string; alt: string; caption: string; cta: string;
};

// Shared patient-facing content can also supply a future specialty landing page.
export const treatments: Treatment[] = [
  {
    id: "ortodoncia", slug: "ortodoncia", name: "Ortodoncia", category: "Alineación y mordida",
    title: "Que tu sonrisa y tu mordida encuentren armonía",
    description: "Si te preocupa la posición de tus dientes o cómo encajan al morder, la ortodoncia puede ser parte de tu atención. Tus objetivos y la salud de tu boca orientan las opciones.",
    assessment: "Posición dental · Relación de mordida · Salud de las encías",
    expectation: "Conocer las alternativas, las etapas y el seguimiento que podría requerir tu caso, antes de decidir.",
    specialist: "Dra. Christel Ramírez · Ortodoncia estética",
    image: "/media/clinica-ortodoncia.webp", alt: "Ilustración de un modelo con brackets y arcos de ortodoncia",
    caption: "Ilustración digital de apoyo", cta: "Valorar mi sonrisa y mordida",
  },
  {
    id: "endodoncia", slug: "endodoncia", name: "Endodoncia", category: "Dolor y conservación dental",
    title: "Saber qué pasa antes de dar un diente por perdido",
    description: "El dolor o una lesión profunda pueden requerir atención del interior del diente. La valoración ayuda a conocer su condición y si es posible tratarlo y restaurarlo.",
    assessment: "Origen de la molestia · Condición del diente · Posibilidad de restauración",
    expectation: "Una explicación de los hallazgos y las opciones para atender la pieza. La posibilidad de conservarla depende de su condición.",
    image: "/media/endodoncia-ilustracion.webp", alt: "Ilustración anatómica de los conductos de un diente",
    caption: "Ilustración anatómica de apoyo · No es un caso clínico", cta: "Solicitar valoración de mi diente",
  },
  {
    id: "implantes", slug: "implantes-dentales", name: "Implantes dentales", category: "Ausencia de una pieza dental",
    title: "Recuperar una pieza empieza por encontrar tu opción",
    description: "Cuando falta un diente, importan la forma de comer, la sonrisa y la salud de los tejidos. Un implante es una de las alternativas que pueden considerarse dentro de la rehabilitación.",
    assessment: "Encías y hueso disponibles · Espacio · Relación con los demás dientes",
    expectation: "Entender si un implante está indicado, qué otras alternativas existen y cuáles serían las etapas de tu atención.",
    specialist: "Dra. Sandra Camacho · Periodoncia e implantes",
    image: "/media/implante-ilustracion.webp", alt: "Ilustración de un implante y su restauración entre dientes",
    caption: "Ilustración de apoyo · No representa un resultado clínico", cta: "Conocer mis opciones de rehabilitación",
  },
  {
    id: "periodoncia", slug: "periodoncia", name: "Periodoncia", category: "Salud de las encías",
    title: "Cuando tus encías necesitan atención",
    description: "Sangrado, cambios en la encía o preocupación por el soporte de tus dientes merecen una revisión. La atención periodontal se enfoca en esos tejidos y en los cuidados que tu caso necesita.",
    assessment: "Estado de las encías · Tejidos de soporte · Antecedentes y cuidados",
    expectation: "Comprender lo que ocurre, las opciones de atención y el seguimiento indicado para mantener el cuidado de tus encías.",
    specialist: "Dra. Sandra Camacho · Periodoncia e implantes",
    image: "/media/clinica-periodoncia.webp", alt: "Ilustración digital sobre las encías y los tejidos de soporte",
    caption: "Ilustración digital de apoyo", cta: "Agendar una valoración de encías",
  },
  {
    id: "cirugia", slug: "cirugia-maxilofacial", name: "Cirugía maxilofacial", category: "Boca y maxilares",
    title: "Una decisión quirúrgica merece claridad",
    description: "Si te han indicado cirugía o tienes un problema de la boca o los maxilares, una valoración especializada ayuda a conocer la indicación y las alternativas. No toda consulta termina en una intervención.",
    assessment: "Motivo de consulta · Exploración · Estudios pertinentes",
    expectation: "Saber qué se propone, por qué, cuáles son las alternativas y qué cuidados requeriría un procedimiento.",
    specialist: "Dr. Marco Maturano · Cirugía maxilofacial",
    image: "/media/clinica-cirugia.webp", alt: "Ilustración clínica de apoyo para cirugía maxilofacial",
    caption: "Ilustración digital de apoyo", cta: "Consultar con el especialista",
  },
  {
    id: "restauraciones", slug: "odontologia-restauradora", name: "Restauraciones estéticas", category: "Función y confianza al sonreír",
    title: "Restaurar también es pensar en tu vida diaria",
    description: "Una pieza fracturada, desgastada o con pérdida de tejido puede afectar cómo comes y sonríes. Buscamos una alternativa de restauración que tome en cuenta su condición, tu mordida y tus objetivos.",
    assessment: "Tejido dental disponible · Función y mordida · Necesidades estéticas",
    expectation: "Conocer el alcance de la restauración, los materiales que podrían utilizarse y sus cuidados, con expectativas realistas para tu caso.",
    specialist: "Dra. Perla Benítez · Odontología restauradora",
    image: "/media/clinica-restauraciones.webp", alt: "Ilustración digital del trabajo de restauración de una pieza anterior",
    caption: "Ilustración digital de apoyo", cta: "Valorar una restauración para mí",
  },
];

export const team = [
  { name: "Perla Benítez", prefix: "Dra.", role: "Odontología restauradora", image: 6 },
  { name: "Christel Ramírez", prefix: "Dra.", role: "Ortodoncia estética", image: 3 },
  { name: "Sandra Camacho", prefix: "Dra.", role: "Periodoncia e implantes", image: 2 },
  { name: "Marco Maturano", prefix: "Dr.", role: "Cirugía maxilofacial", image: 4 },
  { name: "Verónica Téllez", prefix: "Dra.", role: "Odontología familiar", image: 5 },
];

export const reviews = [
  {
    "name": "Rosalilia Vélez Varela",
    "quote": "Excelente atención. Fui atendida con amabilidad y eficiencia; los precios son adecuados."
  },
  {
    "name": "Albino Moreno",
    "quote": "Súper profesional. Excelente doctora y persona. Horarios flexibles. Súper recomendable."
  },
  {
    "name": "Alejandra Nava",
    "quote": "El servicio es excelente. Me explicaron muy bien todo lo que iban a hacerme; la Dra. Perla es amable y cuidadosa."
  },
  {
    "name": "Alejandrina Allard",
    "quote": "La Dra. Perla es excelente dentista. Me explicó con claridad el tratamiento y el consultorio está impecable."
  },
  {
    "name": "Janeth Avila Tapia",
    "quote": "Excelente atención. La doctora es sumamente profesional y atenta."
  },
  {
    "name": "Isaac García",
    "quote": "Gran servicio e información clara y precisa sobre el tratamiento. Muy buena ubicación de la clínica."
  },
  {
    "name": "Mariana Sada",
    "quote": "Calidad en el servicio, excelente atención y trato, higiene y un consultorio agradable."
  },
  {
    "name": "Ana Valentina López De Cea",
    "quote": "Perla Benítez es una excelente dentista. Explica y responde dudas, lo cual da tranquilidad; su trabajo es muy prolijo."
  }
];
