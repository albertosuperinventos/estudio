// ===== CONFIGURACIÓN =====
// Pon aquí tu ID de afiliado de Amazon (termina en -21)
const TAG_AFILIADO = "bertonitop-21";

// Categorías de la web (id: nombre visible + icono + lista oficial de Amazon)
// "svg" es el nombre del icono en lucide.dev/icons
// "amazon" es el final de la dirección amazon.es/gp/bestsellers/XXXX
const CATEGORIAS = {
  tecnologia:  { nombre: "Electrónica", icono: "💻", amazon: "electronics", svg: "smartphone" },
  informatica: { nombre: "Informática", icono: "🖥️", amazon: "computers", svg: "laptop" },
  cocina:      { nombre: "Hogar y cocina", icono: "🍳", amazon: "kitchen", svg: "cooking-pot" },
  juguetes:    { nombre: "Juguetes",    icono: "🧸", amazon: "toys", svg: "toy-brick" },
  videojuegos: { nombre: "Videojuegos", icono: "🎮", amazon: "videogames", svg: "gamepad-2" },
  deporte:     { nombre: "Deporte",     icono: "⚽", amazon: "sports", svg: "dumbbell" },
  belleza:     { nombre: "Belleza",     icono: "💄", amazon: "beauty", svg: "sparkles" },
  moda:        { nombre: "Moda",        icono: "👕", amazon: "fashion", svg: "shirt" },
  libros:      { nombre: "Libros",      icono: "📚", amazon: "books", svg: "book-open" },
  bricolaje:   { nombre: "Bricolaje",   icono: "🔧", amazon: "diy", svg: "hammer" }
};

// ===== PRODUCTOS =====
// Añade productos con el generador: abre la web con ?admin al final de la URL.
// Campos:
//   asin      -> código del producto (en la URL de Amazon: /dp/XXXXXXXXXX)
//   busqueda  -> en vez de asin: texto que se busca en Amazon (abre la búsqueda con tu ID)
//   nombre    -> título corto
//   categoria -> una de las claves de CATEGORIAS
//   precio    -> precio orientativo (texto). Amazon no permite mostrar precios
//                antiguos como actuales: indica la fecha o déjalo vacío.
//   precioAntes -> opcional, para chollos
//   svg       -> opcional, icono propio de lucide.dev/icons si no hay imagen
//   img       -> opcional, URL de imagen sacada de SiteStripe (barra de afiliados)
//   top       -> true si aparece en "Top 10 de la semana"
//   chollo    -> true si aparece en "Chollos del día"
//   guia      -> opcional, id de guía (ver GUIAS)
//
// Ejemplo de línea (la genera el modo ?admin):
//   { asin: "B0XXXXXXXX", nombre: "Freidora de aire 5 L", categoria: "cocina", precio: "", top: true },
const PRODUCTOS = [
  { asin: "B0B81RBV96", nombre: "Trípode flexible para móvil y cámara Goocong", categoria: "tecnologia", svg: "camera", precio: "", top: true, guia: "regalos" },
  { busqueda: "Liar's UNO Mattel", nombre: "Juego de cartas Liar's UNO (Mattel)", categoria: "juguetes", svg: "spade", precio: "", guia: "regalos", top: true },
  { busqueda: "peluche interactivo Grogu Star Wars", nombre: "Peluche interactivo Grogu (Star Wars)", categoria: "juguetes", svg: "heart", precio: "", guia: "regalos", top: true },
  { busqueda: "LEGO Botanicals plantas bailarinas", nombre: "LEGO Botanicals Plantas Bailarinas", categoria: "juguetes", svg: "flower-2", precio: "", guia: "regalos", top: true },
  { busqueda: "Hot Wheels Lamborghini Miura set construcción", nombre: "Hot Wheels Lamborghini Miura para construir", categoria: "juguetes", svg: "car", precio: "", guia: "regalos" },
  { busqueda: "Echo Pop última generación", nombre: "Echo Pop, altavoz inteligente con Alexa", categoria: "tecnologia", svg: "speaker", precio: "", guia: "regalos", top: true },
  { busqueda: "Amazon Fire TV Stick HD última generación", nombre: "Fire TV Stick HD", categoria: "tecnologia", svg: "tv", precio: "", guia: "regalos", top: true },
  { busqueda: "Kindle 16GB última generación", nombre: "Kindle 16 GB (última generación)", categoria: "libros", svg: "book-open", precio: "", guia: "regalos", top: true },
  { busqueda: "JBL GO 5", nombre: "Altavoz JBL GO 5", categoria: "tecnologia", svg: "speaker", precio: "", guia: "regalos", top: true },
  { busqueda: "Soundcore Q20i", nombre: "Auriculares Soundcore Q20i", categoria: "tecnologia", svg: "headphones", precio: "", guia: "regalos" },
  { busqueda: "Philips OneBlade 360", nombre: "Philips OneBlade 360", categoria: "belleza", svg: "scissors", precio: "", guia: "regalos" },
  { busqueda: "Xiaomi Redmi Watch 5 Active", nombre: "Xiaomi Redmi Watch 5 Active", categoria: "tecnologia", svg: "watch", precio: "", guia: "regalos" },
  { busqueda: "Garmin Forerunner 165", nombre: "Garmin Forerunner 165", categoria: "deporte", svg: "watch", precio: "", guia: "regalos" },
];

// ===== GUÍAS =====
const GUIAS = {
  regalos: { titulo: "Los regalos más vendidos", intro: "Lo que más se está regalando estos días en Amazon, elegido uno a uno." },
  navidad30: { titulo: "Regalos de Navidad por menos de 30 €", intro: "Ideas que siempre aciertan sin pasarte de presupuesto." }
};
