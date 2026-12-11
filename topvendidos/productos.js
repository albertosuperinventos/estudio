// ===== CONFIGURACIÓN =====
// Pon aquí tu ID de afiliado de Amazon (termina en -21)
const TAG_AFILIADO = "bertonitop-21";

// Categorías de la web (id: nombre visible + icono + lista oficial de Amazon)
// "amazon" es el final de la dirección amazon.es/gp/bestsellers/XXXX
const CATEGORIAS = {
  tecnologia:  { nombre: "Electrónica", icono: "💻", amazon: "electronics" },
  informatica: { nombre: "Informática", icono: "🖥️", amazon: "computers" },
  cocina:      { nombre: "Hogar y cocina", icono: "🍳", amazon: "kitchen" },
  juguetes:    { nombre: "Juguetes",    icono: "🧸", amazon: "toys" },
  videojuegos: { nombre: "Videojuegos", icono: "🎮", amazon: "videogames" },
  deporte:     { nombre: "Deporte",     icono: "⚽", amazon: "sports" },
  belleza:     { nombre: "Belleza",     icono: "💄", amazon: "beauty" },
  moda:        { nombre: "Moda",        icono: "👕", amazon: "fashion" },
  libros:      { nombre: "Libros",      icono: "📚", amazon: "books" },
  bricolaje:   { nombre: "Bricolaje",   icono: "🔧", amazon: "diy" }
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
// Ejemplo de línea (la genera el modo ?admin):
//   { asin: "B0XXXXXXXX", nombre: "Freidora de aire 5 L", categoria: "cocina", precio: "", top: true },
const PRODUCTOS = [
];

// ===== GUÍAS =====
const GUIAS = {
  navidad30: { titulo: "Regalos de Navidad por menos de 30 €", intro: "Ideas que siempre aciertan sin pasarte de presupuesto." }
};
