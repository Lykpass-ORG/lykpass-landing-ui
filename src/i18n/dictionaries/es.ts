import type { Dictionary } from "./en";

const es: Dictionary = {
  meta: {
    title: "Lykpass: entradas para eventos, así de simple",
    description:
      "Encuentra eventos y reserva en un minuto, sin cuenta. Los organizadores venden entradas, las escanean en la puerta y cobran en su propia moneda. En inglés, francés, alemán y español.",
  },
  pagesMeta: {
    attendees: {
      title: "Para asistentes",
      description: "Descubre qué hay, ve el precio completo desde el principio, paga en un minuto y entra con un código QR. Sin cuenta.",
    },
    organizers: {
      title: "Para organizadores",
      description: "La página de tu evento, la compra, las entradas, el check-in, los cupones, los correos y tus pagos en un solo lugar. Empezar es gratis.",
    },
    boris: {
      title: "Boris, el asistente de IA",
      description: "Boris es el asistente de IA integrado en Lykpass. Encuentra eventos a partir de unas palabras, redacta páginas de eventos y correos, y responde a los organizadores con sus datos reales. Cada decisión la toma una persona.",
    },
    help: {
      title: "Ayuda",
      description: "Respuestas sobre entradas, reservas de grupo, reembolsos, eventos online, pagos y privacidad en Lykpass.",
    },
    terms: { title: "Términos del servicio", description: "Las reglas para usar Lykpass." },
    privacy: { title: "Política de privacidad", description: "Cómo Lykpass recoge, usa y protege tus datos personales." },
  },
  nav: {
    attendees: "Para asistentes",
    organizers: "Para organizadores",
    boris: "Boris",
    help: "Ayuda",
    signIn: "Iniciar sesión",
    findEvents: "Buscar eventos",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    home: "Inicio de Lykpass",
    skip: "Ir al contenido",
    language: "Idioma",
    toDark: "Cambiar a modo oscuro",
    toLight: "Cambiar a modo claro",
    main: "Navegación principal",
  },
  common: {
    findEvents: "Buscar eventos",
    sellTickets: "Vender entradas",
    createEvent: "Crea tu evento",
    sample: "Las pantallas muestran la app de Lykpass con eventos de ejemplo.",
  },
  shots: {
    "m-discover": "La lista de próximos eventos en la app de Lykpass en un teléfono",
    "m-event": "La página de un evento en la app de Lykpass en un teléfono, con sus tipos de entrada y precios",
    "m-checkout": "El pago en Lykpass en un teléfono, con el resumen del pedido y el total",
    "m-ticket": "Una entrada con su código QR en la app de Lykpass en un teléfono",
    "d-discover": "El catálogo de eventos de Lykpass con búsqueda y filtros",
    "d-event": "La página de un evento en Lykpass con fecha, lugar y tipos de entrada",
    "d-dashboard": "El panel de organizador con las ventas por moneda y los próximos eventos",
    "d-create": "La creación de un evento en Lykpass",
    "d-attendees": "La lista de invitados de un evento, con los asistentes que ya han entrado",
    "d-coupons": "Los cupones de un organizador en Lykpass",
    "d-payouts": "Los saldos y el historial de pagos de un organizador",
    "d-marketing": "Los suscriptores y las campañas de correo de un organizador",
    "d-team": "El equipo de un organizador con sus roles y una invitación pendiente",
  },
  hero: {
    l1: "Encuentra el evento.",
    l2: "Consigue tu entrada.",
    l3: "Entra sin más.",
    sub: "En Lykpass la gente encuentra eventos y reserva en un minuto, y los organizadores venden entradas, gestionan la puerta y cobran.",
    note: "No necesitas cuenta para comprar una entrada.",
    stamp: "Validada",
    strip: [
      { label: "Reserva", value: "Sin cuenta" },
      { label: "Precio", value: "Todo incluido, a la vista desde el principio" },
      { label: "Puerta", value: "Check-in con QR en cualquier teléfono" },
      { label: "Cobro", value: "En tu propia moneda" },
    ],
  },
  going: {
    eyebrow: "Para quienes salen",
    title: "De «¿qué hacemos?» a tu entrada en un minuto.",
    steps: [
      {
        tab: "Buscar",
        title: "Encuentra algo por lo que merezca la pena salir de casa.",
        body: "Busca por ciudad, fecha o categoría, o cuéntale a Boris qué te apetece hacer. Cada página de evento se lee en tu idioma.",
      },
      {
        tab: "Elegir",
        title: "Ve el precio completo antes de pagar.",
        body: "Cada tipo de entrada muestra lo que incluye y su precio completo, con el cargo por servicio y los impuestos incluidos. En el último paso no se añade nada.",
      },
      {
        tab: "Pagar",
        title: "Paga sin crear una cuenta.",
        body: "Tu nombre y tu correo, nada más. Paga con tarjeta o billetera digital en una página de pago segura mientras te guardamos las entradas.",
      },
      {
        tab: "Entrar",
        title: "Tu entrada, en tu teléfono.",
        body: "Un código QR en tu correo y en Mis entradas, con un recibo en PDF. Enseña el código en la puerta y entra.",
      },
    ],
    more: "Todo para asistentes",
  },
  run: {
    eyebrow: "Para organizadores",
    title: "Todo lo que necesitas para agotar entradas, en un solo lugar.",
    body: "Crea tu evento, define tus entradas y comparte el enlace. Lykpass se encarga del pago, las entradas, los recordatorios y los reembolsos. La noche la llevas tú.",
    tabs: [
      { tab: "Panel", body: "Entradas vendidas, ingresos y check-ins de cada evento, sumados por moneda." },
      { tab: "Crear", body: "Descríbelo en una frase y Boris redacta la página, o rellénala tú. Guarda un borrador y publica cuando esté listo." },
      { tab: "Cupones", body: "Un porcentaje de descuento, un importe de descuento o entradas gratis con una compra, con los límites que tú pongas." },
      { tab: "Puerta", body: "Escanea códigos QR con cualquier teléfono. Una entrada pasa una sola vez, aunque haya dos escáneres." },
      { tab: "Pagos", body: "Los ingresos de tus entradas, en tu banco y en la moneda en la que vendiste." },
      { tab: "Correos", body: "Escribe a quienes pidieron saber de ti. Darse de baja les cuesta un clic." },
      { tab: "Equipo", body: "Propietarios, gestores y personal de puerta, cada uno con el acceso que su trabajo necesita." },
    ],
    more: "Todo para organizadores",
  },
  details: {
    eyebrow: "La letra pequeña, bien hecha",
    title: "Detalles que la gente nota.",
    items: [
      { title: "Precios con todo incluido", body: "El precio de la página del evento es el precio al pagar: la entrada más el cargo por servicio, impuestos incluidos." },
      { title: "Reembolsos completos", body: "Si un evento se cancela, cada comprador recibe el aviso al momento y el reembolso completo, cargo incluido. Nadie tiene que pedirlo." },
      { title: "N.º de reserva", body: "Seis caracteres abren tu reserva en cualquier dispositivo. Sin cuenta y sin contraseña." },
      { title: "Recordatorios", body: "Un correo el día anterior, con la hora y el lugar. Desactívalos cuando quieras." },
      { title: "Recibos", body: "Un recibo numerado en PDF con cada pedido pagado, en el idioma en que reservaste." },
      { title: "Entradas de grupo", body: "Un dúo, un trío o una mesa entera: una sola entrada puede dar acceso a varias personas." },
      { title: "Eventos guardados", body: "Guarda los que te estás pensando. Te esperan cuando vuelvas." },
      { title: "Tu correo, tú decides", body: "Un organizador solo te escribe si tú lo pediste, y con un clic se acaba." },
    ],
  },
  where: {
    eyebrow: "Dónde funciona",
    title: "Disponible en {count} países.",
    titleFallback: "Disponible en África, Europa y más allá.",
    body: "Las entradas se venden en la moneda local y los organizadores cobran en ella, a través de socios de pago como Stripe, Paystack y Xendit.",
    payouts: "Hoy los organizadores ya pueden cobrar en {count} de ellos.",
    languages: "English · Français · Deutsch · Español",
  },
  faq: {
    eyebrow: "Preguntas",
    title: "Conviene saberlo.",
    more: "Ver todos los temas de ayuda",
    items: [
      {
        q: "¿Necesito una cuenta para comprar una entrada?",
        a: "No. Escribe tu nombre y tu correo al pagar y recibirás la entrada por correo. Si más adelante creas una cuenta con ese correo, tus reservas ya estarán en ella.",
      },
      {
        q: "¿Qué incluye el precio?",
        a: "Todo. El precio que ves es la entrada más el cargo por servicio de Lykpass, impuestos incluidos. Las entradas gratis no tienen cargo.",
      },
      {
        q: "¿Cómo entro?",
        a: "Enseña el código QR del correo de tu entrada o de Mis entradas. El personal lo escanea en la puerta.",
      },
      {
        q: "¿Qué pasa si se cancela un evento?",
        a: "Todas las personas con entrada reciben un correo de inmediato y los pedidos pagados se reembolsan por completo, cargo por servicio incluido. No tienes que solicitarlo.",
      },
      {
        q: "¿Cuánto les cuesta Lykpass a los organizadores?",
        a: "Crear y publicar eventos es gratis, y los eventos gratuitos siguen siéndolo. En las entradas de pago, el comprador paga un cargo por servicio además de tu precio, así que recibes íntegro el precio de tu entrada.",
      },
      {
        q: "¿Cómo cobran los organizadores?",
        a: "Los ingresos de las entradas se abonan en tu cuenta bancaria después del evento, en la moneda en la que se vendieron. Configurar los pagos requiere una breve verificación de identidad.",
      },
      {
        q: "¿Lykpass usa IA?",
        a: "Sí, en forma de un asistente llamado Boris. Te ayuda a encontrar eventos, redacta páginas de eventos y correos para los organizadores y responde a sus preguntas con datos reales. No puede comprar, publicar, enviar ni reembolsar nada: cada decisión la toma una persona.",
      },
      {
        q: "¿Qué idiomas habla Lykpass?",
        a: "Inglés, francés, alemán y español. Las páginas de los eventos se traducen automáticamente, y los correos y recibos llegan en el idioma en que reservaste.",
      },
    ],
  },
  cta: {
    title: "Esta noche empieza aquí.",
    going: { title: "¿Vas a salir?", body: "Mira qué hay y reserva en un minuto.", cta: "Buscar eventos" },
    running: { title: "¿Organizas un evento?", body: "Prepáralo hoy y comparte el enlace esta noche.", cta: "Crea tu evento" },
  },
  attendees: {
    eyebrow: "Para asistentes",
    title: "Una gran noche empieza con una entrada fácil de conseguir.",
    sub: "Descubre qué hay, ve el precio real, paga en un minuto y entra con un código QR. Sin cuenta.",
    rows: [
      {
        title: "Mira qué hay.",
        body: "Busca por ciudad, fecha y categoría, o escribe unas palabras. Las mayúsculas y los acentos nunca importan.",
        points: ["Eventos cerca de ti y online", "Filtros por fecha y categoría", "Guarda eventos para más tarde"],
      },
      {
        title: "Entérate de todo antes de comprar.",
        body: "La fecha y la hora en el lugar del evento, el cartel, el programa, la política de reembolso y cada tipo de entrada con su precio completo.",
        points: ["Traducido a tu idioma", "Precios con todo incluido, sin sorpresas", "Añádelo a tu calendario"],
      },
      {
        title: "Paga en un minuto.",
        body: "Al pagar solo te pedimos tu nombre y tu correo, nada más. Te guardamos las entradas mientras pagas.",
        points: ["Sin cuenta", "Se aceptan cupones", "Tarjetas y billeteras digitales en una página de pago segura"],
      },
      {
        title: "Tu entrada, siempre a mano.",
        body: "En tu correo, en Mis entradas o abierta con tu número de reserva en cualquier teléfono.",
        points: ["Un código QR para la puerta", "Un recibo en PDF", "Un recordatorio el día anterior"],
      },
    ],
    moreTitle: "Y cuando cambian los planes.",
  },
  organizers: {
    eyebrow: "Para organizadores",
    title: "Vende entradas. Gestiona la puerta. Cobra.",
    sub: "La página de tu evento, la compra, las entradas, el check-in, los correos y tus pagos en un solo lugar. Empezar es gratis.",
    secondary: "Mira lo que incluye",
    rows: [
      {
        title: "En marcha en minutos.",
        body: "Añade lo básico, tus tipos de entrada y una portada. Guárdalo como borrador, o publícalo y comparte el enlace.",
        points: ["Tipos de entrada con su propio precio, cantidad y fechas de venta", "Cartel, programa y preguntas frecuentes en la página", "Público, o no listado para tus invitados"],
      },
      {
        title: "Mira cómo van las ventas.",
        body: "Entradas vendidas, ingresos y check-ins de cada evento, sumados por moneda.",
        points: ["Ventas por evento y por tipo de entrada", "Varias monedas, nunca mezcladas", "Un registro de actividad con cada cambio"],
      },
      {
        title: "Dales un motivo para reservar ya.",
        body: "Códigos con un porcentaje de descuento, un importe de descuento o entradas gratis con una compra.",
        points: ["Límites de usos, fechas y tipos de entrada", "Un enlace que aplica el código por el comprador", "Mira lo que aportó cada código"],
      },
      {
        title: "Una puerta que no se atasca.",
        body: "Escanea entradas con cualquier teléfono. La lista de invitados se actualiza para todos los que están en la puerta.",
        points: ["Una entrada solo pasa una vez", "Busca a un invitado por nombre o número de reserva", "El personal de puerta ve cuántos han entrado, nunca los ingresos"],
      },
      {
        title: "Cobra en tu propia moneda.",
        body: "Los ingresos llegan a tu cuenta bancaria después de cada evento. Vende en varios países y cada uno te paga localmente.",
        points: ["Saldos e historial por moneda", "Nos ocupamos de los reembolsos", "Tus datos bancarios se quedan con el proveedor de pagos"],
      },
      {
        title: "Haz que vuelvan.",
        body: "Escribe a quienes pidieron tus novedades. Cada mensaje incluye la baja en un clic.",
        points: ["Solo suscriptores que dijeron que sí", "Un borrador para tu próximo evento, listo para editar", "Sin píxeles de seguimiento"],
      },
      {
        title: "Trae a tu equipo.",
        body: "Invita a gestores y personal de puerta. Cada persona tiene justo lo que su trabajo necesita.",
        points: ["Roles de propietario, gestor y puerta", "Invitaciones por correo", "Mira quién cambió qué, y cuándo"],
      },
    ],
    fees: {
      eyebrow: "Precios",
      title: "Lo que cuesta.",
      items: [
        { title: "Eventos gratuitos", value: "Gratis", body: "Sin cargo para ti ni para tus invitados." },
        { title: "Entradas de pago", value: "Tu precio es tuyo", body: "Los compradores pagan aparte un cargo por servicio, que ven antes de pagar. Nunca sale del precio de tu entrada." },
        { title: "Para empezar", value: "Gratis", body: "Sin coste de alta ni cuota mensual. Crea, publica y comparte." },
      ],
    },
  },
  help: {
    eyebrow: "Ayuda",
    title: "¿Cómo podemos ayudarte?",
    sub: "Respuestas sobre entradas, reembolsos, pagos y tus datos.",
    search: "Busca en las respuestas",
    all: "Todos los temas",
    empty: "No hay nada para «{q}». Prueba con otras palabras.",
    contactTitle: "¿Sigues con dudas?",
    contactBody: "En la app, Boris responde al instante y una persona del equipo de soporte está ahí cuando la necesitas. O escríbenos.",
    contactCta: "Contactar con soporte",
  },
  legal: {
    eyebrow: "Legal",
    inForce: "En vigor desde el {date}",
    version: "Versión {version}",
    minutes: "{count} min de lectura",
    contents: "En esta página",
    upcoming: "Una nueva versión entra en vigor el {date}.",
    versions: "Ver todas las versiones en la app",
    terms: "Términos del servicio",
    privacy: "Política de privacidad",
    alsoRead: "Lee también",
    unavailableTitle: "No hemos podido cargar este documento ahora mismo.",
    unavailableBody: "Siempre está disponible en la app de Lykpass.",
    open: "Abrirlo en la app",
  },
  boris: {
    eyebrow: "Boris · Asistente de IA",
    title: "Pregúntale a Boris.",
    body: "Boris es el asistente de IA integrado en Lykpass. Cuéntale qué te apetece hacer y encuentra el plan. Describe tu evento en una frase y redacta la página. Pregúntale cómo van las ventas y responde con tus datos reales. Él redacta y explica. Tú decides.",
    more: "Conoce a Boris",
    alt: "Boris, el asistente de IA de Lykpass: una cara naranja con un gorro de fiesta",
    demo: {
      label: "Una conversación de ejemplo con Boris",
      ai: "Con ayuda de IA",
      thinking: "Boris está pensando",
      basedOn: "Basado en:",
      understood: "Boris ha entendido:",
      suggestions: "Preguntas sugeridas",
      sample: "Una conversación de ejemplo, con eventos de ejemplo.",
      sides: [
        {
          tab: "Vas a salir",
          title: "Cuéntale a Boris qué te apetece hacer.",
          body: "Bastan unas palabras. Boris muestra lo que ha entendido y encuentra eventos que encajan. Después de reservar, encuentra tu entrada y prepara una solicitud de reembolso para que la decida una persona.",
          status: "Encuentra eventos y consulta tus reservas",
          note: "Boris puede equivocarse. Los precios, las fechas y tus entradas salen de los registros de Lykpass, no de la IA.",
          asks: [
            {
              q: "Amapiano en Berlín este fin de semana",
              a: "",
              tags: [
                "Berlín",
                "Este fin de semana",
                "Amapiano",
              ],
              event: "Sunbird Sessions: Berlín",
              eventMeta: "sáb. · 22:00 · Halle am Ufer",
              basis: "",
              action: "Ver el evento",
            },
            {
              q: "¿Dónde está mi entrada?",
              a: "La reserva 7Q4MX2 está confirmada: 2 entradas para Sunbird Sessions: Berlín. Están en Mis entradas y en tu correo.",
              tags: [],
              event: "",
              eventMeta: "",
              basis: "tus reservas",
              action: "Abrir Mis entradas",
            },
            {
              q: "Quiero un reembolso",
              a: "Puedo preparar la solicitud de la reserva 7Q4MX2. La revisa una persona: no se te reembolsa automáticamente, y tus entradas siguen siendo válidas hasta que se apruebe.",
              tags: [],
              event: "",
              eventMeta: "",
              basis: "la política de reembolso del evento",
              action: "Preparar la solicitud",
            }
          ],
        },
        {
          tab: "Organizas",
          title: "Pregúntale a Boris cómo va todo.",
          body: "Boris lee tus eventos, tus ventas y tu lista de invitados y responde a partir de ellos, indicando en qué se basa. También redacta la página de tu evento y tu próximo correo. Tú lo revisas todo y pulsas el botón.",
          status: "Lee tus eventos y ventas",
          note: "Boris responde con tus datos y no puede publicar, enviar ni cambiar nada.",
          asks: [
            {
              q: "¿Se agotará Sunbird Sessions: Berlín?",
              a: "Sunbird Sessions: Berlín: 319 de 480 entradas vendidas. Calculo entre 410 y 460 para el día del evento, unas 436 (confianza media). Es una estimación.",
              tags: [],
              event: "",
              eventMeta: "",
              basis: "previsión según el ritmo de ventas de Sunbird Sessions: Berlín",
              action: "Ver la previsión",
            },
            {
              q: "¿Qué tipo de entrada se vende mejor?",
              a: "General de Afrobeats en la laguna es tu entrada más vendida, con 874 ventas.",
              tags: [],
              event: "",
              eventMeta: "",
              basis: "entradas vendidas por tipo, ordenadas",
              action: "",
            },
            {
              q: "Redactar una campaña",
              a: "Puedo redactar asuntos, textos y públicos para Sunbird Sessions: Berlín. Tú editas y apruebas cada envío.",
              tags: [],
              event: "",
              eventMeta: "",
              basis: "",
              action: "Redactar una campaña",
            }
          ],
        }
      ],
    },
    notes: {
      attendees: {
        title: "¿No sabes qué buscar?",
        body: "Cuéntale a Boris qué te apetece hacer. Muestra lo que ha entendido y encuentra eventos que encajan.",
      },
      organizers: {
        title: "¿Vas con prisa?",
        body: "Describe tu evento en una frase y Boris redacta la página. Tú la editas y la publicas.",
      }
    },
    page: {
      title: "Este es Boris.",
      sub: "El asistente de IA integrado en Lykpass. Ayuda a la gente a encontrar su plan y a los organizadores a llenar el suyo. Boris redacta, explica y señala el camino. Tú decides.",
      hello: "Hola, soy Boris.",
      helloMeta: "Asistente de IA · EN · FR · DE · ES",
      demoEyebrow: "En acción",
      demoTitle: "Pregúntale algo.",
      doesEyebrow: "Qué hace Boris",
      doesTitle: "Un asistente, a los dos lados de la puerta.",
      going: {
        title: "Cuando sales",
        items: [
          {
            title: "Encuentra tu plan",
            body: "Escribe qué te apetece hacer. Boris muestra lo que ha entendido, para que puedas corregirlo.",
          },
          {
            title: "Responde sobre un evento",
            body: "Pregunta por los precios, el parking o la política de reembolso. Responde con lo que dice la página del evento y cita la fuente.",
          },
          {
            title: "Explica sus recomendaciones",
            body: "Activa la personalización y Boris te dice por qué aparece cada evento. Sigue desactivada hasta que tú quieras.",
          },
          {
            title: "Ayuda después de reservar",
            body: "Encuentra tu entrada, explica la política de reembolso y prepara una solicitud. Decide una persona, que puede seguir con el chat.",
          }
        ],
      },
      running: {
        title: "Cuando organizas",
        items: [
          {
            title: "Redacta la página de tu evento",
            body: "Describe el evento en una frase. Boris redacta el título, la descripción, las etiquetas, la categoría y la edad recomendada para que tú lo edites.",
          },
          {
            title: "Conoce tus números",
            body: "Las ventas, la entrada más vendida, lo que está agotado y quién está en la lista de invitados, con tus propios datos.",
          },
          {
            title: "Prevé con cautela",
            body: "Una estimación de hasta dónde llegarán las ventas y de cuánta gente vendrá. Si hay poco historial, lo dice en lugar de adivinar.",
          },
          {
            title: "Redacta tu próximo correo",
            body: "Asuntos y textos para quienes pidieron tus novedades. Tú editas y apruebas cada envío.",
          }
        ],
      },
      rules: {
        eyebrow: "Reglas de la casa",
        title: "Servicial, y sabe cuál es su sitio.",
        items: [
          {
            title: "El botón lo pulsas tú",
            body: "Boris no puede comprar, publicar, enviar ni cambiar nada. Redacta, responde y te lleva a la página adecuada.",
          },
          {
            title: "Cita su fuente",
            body: "Cada respuesta dice en qué se basa: tus ventas, tu lista de invitados, la página del evento.",
          },
          {
            title: "Los hechos salen de los registros",
            body: "Los precios, las fechas, la disponibilidad y el estado de un pedido salen de los registros de Lykpass, no de la IA.",
          },
          {
            title: "No adivina",
            body: "Cuando le falta información, Boris lo dice. Aun así puede equivocarse: comprueba lo importante en la página del evento.",
          },
          {
            title: "Los reembolsos los decide una persona",
            body: "Boris puede preparar una solicitud de reembolso. Una persona revisa cada una, y cada pago a un organizador.",
          },
          {
            title: "Siempre hay una persona cerca",
            body: "En soporte, Boris te pasa con alguien del equipo, y tu chat puede ir contigo.",
          },
          {
            title: "No es material de entrenamiento",
            body: "Los proveedores de IA que hay detrás de Boris solo siguen nuestras instrucciones y no pueden entrenar sus modelos con tus datos.",
          },
          {
            title: "Puedes apagarlo",
            body: "La personalización es opcional, puedes borrar tus datos de IA cuando quieras y todo funciona sin Boris.",
          }
        ],
      },
      faq: {
        eyebrow: "Preguntas",
        title: "Sobre la IA.",
        items: [
          {
            q: "¿Boris es una persona?",
            a: "No. Boris es un asistente de IA, y lo que escribe va marcado como «Con ayuda de IA». Si quieres hablar con una persona, el equipo de soporte está en la app.",
          },
          {
            q: "¿Boris puede equivocarse?",
            a: "Sí. Los precios, las fechas, la disponibilidad y el estado de tus entradas salen de nuestros registros, no de la IA, pero Boris puede entender mal una pregunta. Comprueba los datos importantes en la página del evento o al pagar.",
          },
          {
            q: "¿Boris puede actuar en mi nombre?",
            a: "No. No puede comprar, publicar, enviar, reembolsar ni cambiar nada. Redacta, responde y te lleva a la página adecuada, y cada decisión la tomas tú.",
          },
          {
            q: "¿Qué pasa con lo que le cuento a Boris?",
            a: "Lo usamos para responderte. Los proveedores de IA que hay detrás de Boris siguen nuestras instrucciones y no pueden entrenar sus modelos con tus datos. Puedes borrar tus datos de IA en la página Privacidad y datos de IA de la app.",
          },
          {
            q: "¿Tengo que usar Boris?",
            a: "No. La búsqueda, la compra, las entradas y el panel funcionan sin él, y la personalización sigue desactivada hasta que la actives.",
          }
        ],
      }
    },
  },
  notFound: {
    title: "Esta página no está en la lista.",
    body: "Puede que el enlace sea antiguo o que la página se haya movido.",
    cta: "Volver al inicio",
  },
  card: {
    bar: "Conciertos, fiestas, charlas y más",
    left: "Reserva en un minuto",
    right: "Precios con todo incluido",
  },
  footer: {
    tagline: "Entradas para las noches por las que merece la pena salir.",
    site: "Lykpass",
    app: "App",
    legal: "Legal",
    myTickets: "Mis entradas",
    createEvent: "Crear un evento",
    rights: "Todos los derechos reservados.",
  },
};

export default es;
