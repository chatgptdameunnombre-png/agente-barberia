// El guion del pitch en vivo. Es la única fuente: lo leen la página del guion (index.html)
// y hacer-guion-md.cjs, que escribe ../GUION.md.
// "de" dice quién habla esa lámina cuando son 4 y cuando son 3 (sin la persona B).
// [clic] marca cuándo se aprieta la flecha. "acc" es algo que se hace, no se dice.
// "q: 'T'" es una línea que dicen todos.
var GUION = {
  minutos: 5,
  personas: { A: 'Gael', B: 'Ricardo', C: 'Flores', D: 'Axel' },
  falta: 'B',
  laminas: [
    { n: 1, nombre: 'Portada', de: { 4: 'A', 3: 'A' }, lineas: [
      { t: 'Hola, tiburones. Nosotros somos Brai.' },
      { q: 'T', acc: 'Cada quien dice su nombre, rápido y fuerte.', seg: 6 },
    ] },
    { n: 2, nombre: 'El gancho', de: { 4: 'A', 3: 'A' }, lineas: [
      { t: 'Imaginen esto. Un artista pinta un cuadro durante meses. [clic] Lo vende. [clic] Y nunca vuelve a saber de él.' },
    ] },
    { n: 3, nombre: 'Tres dudas', de: { 4: 'A', 3: 'A' }, lineas: [
      { t: '[clic] ¿Es original? Nadie lo sabe. [clic] ¿Dónde está? El artista pierde el rastro. [clic] ¿Y su historia? Jamás se cuenta.' },
    ] },
    { n: 4, nombre: 'La solución', de: { 4: 'A', 3: 'A' }, lineas: [
      { t: 'Por eso creamos Brai. Un sello detrás de cada obra. Acercas tu celular, y la obra te cuenta su historia. Sin descargar nada.' },
    ] },
    { n: 5, nombre: 'La web en vivo', de: { 4: 'B', 3: 'C' }, lineas: [
      { t: 'Y la página ya funciona. Se las vamos a enseñar.' },
      { acc: 'Toca el enlace «Código 7KQ2X» de la lámina: se abre la obra de ejemplo en otra pestaña. Enséñala y regresa a la presentación.', seg: 20 },
      { t: 'Este código viene junto al sello. Lo abres, y aquí está la obra, con su historia.' },
      { acc: 'Sin internet: no abras nada y sigue con la lámina 6, que enseña la misma pantalla.', seg: 0 },
    ] },
    { n: 6, nombre: 'Registrada por el artista', de: { 4: 'B', 3: 'C' }, lineas: [
      { t: '[clic] Aquí dice quién la pintó, y que la registró el propio artista. [clic] Cada obra se entrega con una tarjeta firmada. [clic] Con ella, el comprador la reclama y queda como su dueño. Así, quien la pintó sabe quién la reclamó.' },
    ] },
    { n: 7, nombre: 'Cuatro pasos', de: { 4: 'C', 3: 'C' }, lineas: [
      { t: 'Funciona en cuatro pasos. Uno: el artista registra su obra, con fotos y su historia. [clic] Dos: le ponemos el sello por detrás. [clic] Tres: la entrega con su tarjeta firmada. [clic] Cuatro: el comprador la reclama.' },
    ] },
    { n: 8, nombre: 'Cualquier celular', de: { 4: 'C', 3: 'D' }, lineas: [
      { t: 'Y funciona en cualquier celular. Si tiene NFC, lo tocas. Si no, escaneas el QR. Y si no, escribes el código.' },
    ] },
    { n: 9, nombre: 'El sello', de: { 4: 'C', 3: 'D' }, lineas: [
      { t: 'Este es el sello: una calcomanía con un chip NFC, lo mismo que usas para pagar acercando la tarjeta. [clic] Ya compramos los primeros 100, por casi 253 pesos. [clic] Cada uno nos costó 2 pesos con 53 centavos. Es el único número que traemos hoy, porque es el único que ya pagamos de verdad.' },
    ] },
    { n: 10, nombre: 'Quién paga', de: { 4: 'D', 3: 'D' }, lineas: [
      { t: '¿Y cómo gana Brai? Paga el artista, por tener sus obras registradas. [clic] Estamos probando dos formas: por mes, o por obra. Cuál se queda lo van a decidir los propios artistas.' },
    ] },
    { n: 11, nombre: 'Nuestro diferenciador', de: { 4: 'D', 3: 'D' }, lineas: [
      { t: 'Ya existen certificados digitales, y algunos también usan NFC. [clic] Nuestro diferenciador es el sello NFC junto con el sistema que hay detrás: la página de cada obra, el registro de su dueño y el panel del artista. En México no encontramos a nadie que lo haga así.' },
    ] },
    { n: 12, nombre: 'Lo que ya existe', de: { 4: 'D', 3: 'A' }, lineas: [
      { t: 'Esto es lo que ya existe hoy. La página, [clic] la ficha de cada obra, y el panel donde el artista ve quién la reclamó. [clic] Hoy todo es con obras de ejemplo, porque todavía no tenemos artistas reales.' },
    ] },
    { n: 13, nombre: 'Cierre', de: { 4: 'A', 3: 'A' }, lineas: [
      { t: 'Tiburones, hoy Brai es un prototipo que ya funciona. El siguiente paso es probarlo con artistas reales.' },
      { t: 'Somos Brai.' },
      { q: 'T', t: 'Cada obra sabe de dónde viene.' },
    ] },
  ],
  enlaces: [
    { t: 'La presentación animada', u: 'https://tuagentedeia.com/brai/pitch/', n: 'Flecha o clic para avanzar, F para pantalla completa.' },
    { t: 'La web de Brai', u: 'https://braiart.vercel.app/', n: 'Para escribir el código 7KQ2X en «Verificar obra».' },
    { t: 'La obra de ejemplo', u: 'https://braiart.vercel.app/o/7KQ2X', n: 'Lo que se abre al tocar el sello. Es el enlace de la lámina 5.' },
    { t: 'La página del artista', u: 'https://braiart.vercel.app/a/ejemplo', n: 'Por si preguntan qué ve el público del artista.' },
    { t: 'El panel del artista', u: 'https://braiart.vercel.app/panel', n: 'Por si preguntan cómo sabe el artista quién reclamó.' },
    { t: 'La web sin depender de Vercel', u: 'https://tuagentedeia.com/brai/', n: 'La misma web, de respaldo.' },
    { t: 'Este guion', u: 'https://tuagentedeia.com/brai/guion/', n: 'Para abrirlo en el celular.' },
  ],
  preguntas: [
    { p: '¿Cuánto cuesta? ¿Cuánto van a cobrar?', r: 'Hoy solo damos un número, porque es el único real: 100 sellos por 252.97 pesos, 2.53 cada uno. Los demás costos y el precio los estamos sacando con cotizaciones y entrevistas. Preferimos no decir un número que no podamos comprobar.' },
    { p: '¿Cómo van a ganar dinero?', r: 'Paga el artista por tener sus obras registradas. Estamos probando dos formas: una mensualidad o un pago por obra. Las entrevistas con artistas deciden cuál se queda.' },
    { p: '¿Ya tienen clientes?', r: 'Todavía no. Ningún artista nos ha pagado. Hoy es un prototipo con obras de ejemplo. El siguiente paso es probarlo con artistas reales.' },
    { p: '¿Por qué no trajeron una obra con su sello?', r: 'Hoy presentamos la idea y la página funcionando. Poner el sello en obras reales es el siguiente paso.' },
    { p: '¿Y si alguien copia el sello?', r: 'El sello de hoy es básico y se puede copiar. Por eso no decimos que es imposible de falsificar: decimos «registrada por el artista». Para engañar a alguien tendrían que copiar el sello y además lograr que el cuadro coincida con las fotos del registro. El siguiente paso es un sello más seguro, el NTAG 424 DNA, que cambia su firma en cada toque.' },
    { p: 'Otros también usan NFC. ¿Qué los hace distintos?', r: 'Es cierto: Verisart y otros venden sellos NFC. Nuestro diferenciador es el sello junto con el sistema que hay detrás: el comprador reclama la obra con su tarjeta firmada, queda como su dueño y el artista lo ve en su panel. En México no encontramos a nadie que lo haga así para artistas.' },
    { p: '¿Por qué pagarles si hay opciones gratis?', r: 'Las gratis dan el certificado digital y el artista hace todo solo. Lo nuestro es el sello NFC con todo el sistema detrás: la página de la obra, el registro del dueño y el panel del artista. Además vamos en persona y todo está en español.' },
    { p: '¿Qué pasa si el comprador no reclama la obra?', r: 'Nada se rompe. La obra sigue registrada por el artista y su página funciona igual. Solo dice «Sin reclamar».' },
    { p: '¿Y si el celular no tiene NFC?', r: 'Escanea el QR que va junto al sello, o escribe el código en la página. Son tres puertas a la misma página.' },
    { p: '¿Qué es NFC?', r: 'Es lo mismo que usas para pagar acercando la tarjeta. El celular lee el sello cuando lo acercas, sin instalar ninguna app.' },
  ],
  antes: [
    'Abran la presentación y, en otra pestaña, la web de Brai. Dejen las dos listas antes de empezar.',
    'Prueben el enlace «Código 7KQ2X» de la lámina 5: debe abrir la obra de ejemplo.',
    'Si no hay internet, no abran la web: la lámina 6 enseña la misma pantalla.',
    'Pongan pantalla completa con la tecla F. Una sola persona aprieta la flecha.',
    'Ensayen dos veces con cronómetro. Si pasan de 5 minutos, corten palabras, no hablen más rápido.',
    'Díganlo con sus palabras. El guion es una guía, no hay que recitarlo.',
  ],
}
if (typeof module !== 'undefined') module.exports = GUION
