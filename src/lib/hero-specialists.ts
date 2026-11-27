import type { ContactIntent } from "./clinic";

export type HeroSpecialist = {
  id: string;
  firstName: string;
  name: string;
  role: string;
  image: number;
  lead: string;
  emphasis: string;
  text: string;
  intent: ContactIntent;
  tone: string;
  ink: string;
  muted: string;
  accent: string;
  button: string;
  buttonText: string;
  gold: string;
};

// Editorial messages about each specialty; these are not quotations or testimonials.
export const heroSpecialists: HeroSpecialist[] = [
  {
    id: "perla", firstName: "Perla", name: "Dra. Perla Benítez",
    role: "Odontología restauradora", image: 6,
    lead: "Volver a sonreír", emphasis: "con confianza",
    text: "Comer, hablar y sonreír también cuentan. Buscamos opciones de restauración que consideren tu función, tu estética y lo que necesitas.",
    intent: "restauraciones", tone: "#eeeae4", ink: "#29313d", muted: "#50565d", accent: "#624476", button: "#293c42", buttonText: "#ffffff", gold: "#936b28",
  },
  {
    id: "sandra", firstName: "Sandra", name: "Dra. Sandra Camacho",
    role: "Periodoncia e implantes", image: 2,
    lead: "La salud de tus encías", emphasis: "también cuenta",
    text: "Cuidamos los tejidos que sostienen tus dientes. Si necesitas reponer una pieza, valoramos las opciones para recuperar salud y estabilidad.",
    intent: "periodoncia", tone: "#31263a", ink: "#f4f0ea", muted: "#ddd4df", accent: "#dbc6ae", button: "#f0e8dd", buttonText: "#31263a", gold: "#e7bc62",
  },
  {
    id: "christel", firstName: "Christel", name: "Dra. Christel Ramírez",
    role: "Ortodoncia estética", image: 3,
    lead: "Una sonrisa en armonía", emphasis: "con tu mordida",
    text: "La ortodoncia va más allá de alinear dientes. Tu forma de morder, la función y tus objetivos también guían el tratamiento.",
    intent: "ortodoncia", tone: "#eae5ef", ink: "#2c3140", muted: "#55525f", accent: "#67537c", button: "#4f3c60", buttonText: "#ffffff", gold: "#936b28",
  },
  {
    id: "marco", firstName: "Marco", name: "Dr. Marco Maturano",
    role: "Cirugía maxilofacial", image: 4,
    lead: "Tu salud", emphasis: "en manos especializadas",
    text: "Los problemas de la boca y los maxilares merecen una valoración cuidadosa. Conoce si requieren cirugía, qué alternativas hay y cómo seguir.",
    intent: "cirugia", tone: "#e1e9e8", ink: "#263a3d", muted: "#4b595b", accent: "#4c6e69", button: "#2d514f", buttonText: "#ffffff", gold: "#936b28",
  },
  {
    id: "veronica", firstName: "Verónica", name: "Dra. Verónica Téllez",
    role: "Odontología familiar", image: 5,
    lead: "Cuidar tu salud bucal", emphasis: "en cada etapa",
    text: "Desde la prevención hasta las molestias cotidianas, te acompañamos para identificar lo que necesitas y dar continuidad a tu atención.",
    intent: "valoracion", tone: "#efe4dc", ink: "#3c3036", muted: "#62565d", accent: "#805a69", button: "#624350", buttonText: "#ffffff", gold: "#936b28",
  },
];
