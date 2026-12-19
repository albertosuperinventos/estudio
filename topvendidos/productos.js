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
//   foto      -> opcional, código de foto libre de Unsplash (images.unsplash.com/photo-XXXX); sale como "Imagen ilustrativa"
//   img       -> opcional, URL de imagen sacada de SiteStripe (barra de afiliados)
//   top       -> true si aparece en "Top 10 de la semana"
//   chollo    -> true si aparece en "Chollos del día"
//   novedad   -> true para la etiqueta "Novedad" (sin foto sale una tarjeta de color)
//   guia      -> opcional, id de guía (ver GUIAS)
//
// Ejemplo de línea (la genera el modo ?admin):
//   { asin: "B0XXXXXXXX", nombre: "Freidora de aire 5 L", categoria: "cocina", precio: "", top: true },
const PRODUCTOS = [
  {"asin": "B0CJJ712ZX", "nombre": "TP-Link Deco BE65 WiFi 7 Mesh (BE9300, tribanda)", "categoria": "informatica", "precio": "", "chollo": true, "fecha_chollo": "2026-12-16"},
  { asin: "8408296965", nombre: "El plan maestro (Javier Sierra)", categoria: "libros", svg: "book-open", img: "img/el-plan-maestro.jpg", precio: "", top: true, guia: "regalos" },
  { asin: "B0FGDJCKXS", nombre: "Murdoku: 80 acertijos de lógica y asesinatos", categoria: "libros", svg: "puzzle", precio: "", top: true, guia: "regalos" },
  { asin: "8491296026", nombre: "Espinas en el aire (Javier Castillo)", categoria: "libros", svg: "book-open", precio: "", top: true, guia: "regalos" },
  { asin: "B0HL7V4CXD", nombre: "Calentador de manos recargable YOOKESEN", categoria: "deporte", svg: "flame", precio: "", top: true, guia: "regalos" },
  { asin: "B0DDLCLFFX", nombre: "Micrófono inalámbrico DJI Mic Mini para móvil", categoria: "tecnologia", svg: "mic", precio: "", top: true, guia: "regalos" },
  { asin: "B0G4M3QCJD", nombre: "Altavoz karaoke con 2 micrófonos inalámbricos", categoria: "tecnologia", svg: "mic-vocal", precio: "", top: true, guia: "regalos" },
  { asin: "B09FSG3PQS", nombre: "Guirnalda de luces LED 5 m", categoria: "cocina", svg: "lightbulb", precio: "", top: true, guia: "regalos" },
  { asin: "B07Z5LKT1Q", nombre: "Smartbox Caja Regalo Sensaciones de Bienestar", categoria: "belleza", svg: "gift", precio: "", top: true, guia: "regalos" },
  { asin: "B01N074ELB", nombre: "Elf on the Shelf (elfo de Navidad)", categoria: "juguetes", svg: "sparkles", precio: "", top: true, guia: "regalos" },
  { busqueda: "Barbie Signature Leo Messi Kenbassador", nombre: "Barbie Signature Leo Messi Kenbassador (muñeco de colección)", categoria: "juguetes", svg: "star", precio: "79,18 €", precioAntes: "89,99 €", top: true, novedad: true, guia: "regalos" },
  { asin: "B0B81RBV96", nombre: "Trípode flexible para móvil y cámara Goocong", categoria: "tecnologia", svg: "camera", foto: "1644021006592-514aebcf9720", precio: "", top: true, guia: "regalos" },
  { busqueda: "Liar's UNO Mattel", nombre: "Juego de cartas Liar's UNO (Mattel)", categoria: "juguetes", svg: "spade", foto: "1592486270660-3fdcfd944c03", precio: "", guia: "regalos", top: true },
  { busqueda: "LEGO Botanicals plantas bailarinas", nombre: "LEGO Botanicals Plantas Bailarinas", categoria: "juguetes", svg: "flower-2", foto: "1648978055911-02e80b001c19", precio: "", guia: "regalos", top: true },
  { busqueda: "Hot Wheels Lamborghini Miura set construcción", nombre: "Hot Wheels Lamborghini Miura para construir", categoria: "juguetes", svg: "car", foto: "1447931958677-954446df5f70", precio: "", guia: "regalos" },
  { busqueda: "Echo Pop última generación", nombre: "Echo Pop, altavoz inteligente con Alexa", categoria: "tecnologia", svg: "speaker", foto: "1544451094-024eba82aa30", precio: "", guia: "regalos", top: true },
  { busqueda: "Amazon Fire TV Stick HD última generación", nombre: "Fire TV Stick HD", categoria: "tecnologia", svg: "tv", foto: "1593784991188-c899ca07263b", precio: "", guia: "regalos", top: true },
  { busqueda: "Kindle 16GB última generación", nombre: "Kindle 16 GB (última generación)", categoria: "libros", svg: "book-open", foto: "1455541504462-57ebb2a9cec1", precio: "", guia: "regalos", top: true },
  { busqueda: "JBL GO 5", nombre: "Altavoz JBL GO 5", categoria: "tecnologia", svg: "speaker", foto: "1732229033839-c76b4071c449", precio: "", guia: "regalos", top: true },
  { busqueda: "Soundcore Q20i", nombre: "Auriculares Soundcore Q20i", categoria: "tecnologia", svg: "headphones", foto: "1505740420928-5e560c06d30e", precio: "", guia: "regalos" },
  { busqueda: "Philips OneBlade 360", nombre: "Philips OneBlade 360", categoria: "belleza", svg: "scissors", foto: "1508380702597-707c1b00695c", precio: "", guia: "regalos" },
  { busqueda: "Xiaomi Redmi Watch 5 Active", nombre: "Xiaomi Redmi Watch 5 Active", categoria: "tecnologia", svg: "watch", foto: "1777496410128-926b2d0083f9", precio: "", guia: "regalos" },
  { busqueda: "Garmin Forerunner 165", nombre: "Garmin Forerunner 165", categoria: "deporte", svg: "watch", foto: "1659366100463-9e29a63adcc2", precio: "", guia: "regalos" },
];

// ===== GUÍAS =====
const GUIAS = {
  regalos: { titulo: "Los regalos más vendidos", intro: "Lo que más se está regalando estos días en Amazon, elegido uno a uno." },
  navidad30: { titulo: "Regalos de Navidad por menos de 30 €", intro: "Ideas que siempre aciertan sin pasarte de presupuesto." }
};
