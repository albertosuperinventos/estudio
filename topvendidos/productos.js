// ===== CONFIGURACIÓN =====
// Pon aquí tu ID de afiliado de Amazon (termina en -21)
const TAG_AFILIADO = "bertonitop-21";

// Categorías de la web (id: nombre visible + icono)
const CATEGORIAS = {
  tecnologia: { nombre: "Tecnología", icono: "💻" },
  hogar:      { nombre: "Hogar",      icono: "🏠" },
  cocina:     { nombre: "Cocina",     icono: "🍳" },
  deporte:    { nombre: "Deporte",    icono: "⚽" },
  juguetes:   { nombre: "Juguetes",   icono: "🧸" },
  belleza:    { nombre: "Belleza",    icono: "💄" }
};

// ===== PRODUCTOS =====
// Añade productos con el generador: abre la web con ?admin al final de la URL.
// Campos:
//   asin      -> código del producto (en la URL de Amazon: /dp/XXXXXXXXXX)
//   nombre    -> título corto
//   categoria -> una de las claves de CATEGORIAS
//   precio    -> precio orientativo (texto). Amazon no permite mostrar precios
//                antiguos como actuales: indica la fecha o déjalo vacío.
//   precioAntes -> opcional, para chollos
//   img       -> opcional, URL de imagen sacada de SiteStripe (barra de afiliados)
//   top       -> true si aparece en "Top 10 de la semana"
//   chollo    -> true si aparece en "Chollos del día"
//   guia      -> opcional, id de guía (ver GUIAS)
//
// Los siguientes son EJEMPLOS: sustitúyelos por productos reales.
const PRODUCTOS = [
  { asin: "B000000001", nombre: "EJEMPLO · Auriculares inalámbricos", categoria: "tecnologia", precio: "", top: true },
  { asin: "B000000002", nombre: "EJEMPLO · Freidora de aire 5 L", categoria: "cocina", precio: "", top: true, guia: "navidad30" },
  { asin: "B000000003", nombre: "EJEMPLO · Balón de voleibol", categoria: "deporte", precio: "", chollo: true },
  { asin: "B000000004", nombre: "EJEMPLO · Juego de mesa familiar", categoria: "juguetes", precio: "", guia: "navidad30" }
];

// ===== GUÍAS =====
const GUIAS = {
  navidad30: { titulo: "Regalos de Navidad por menos de 30 €", intro: "Ideas que siempre aciertan sin pasarte de presupuesto." }
};
