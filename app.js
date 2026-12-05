'use strict';

const icons = {
  box: '<path d="m12 3 9 5v8l-9 5-9-5V8zM3 8l9 5 9-5m-9 5v8M7.5 5.5l9 5"/>',
  user: '<circle cx="12" cy="8" r="3"/><path d="M5 21v-2a7 7 0 0 1 14 0v2"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5zm-9 9 9 5 9-5M3 16l9 5 9-5"/>',
  ad: '<path d="M4 10v4h4l9 4V6l-9 4zm4 4 2 6h3m7-11 2-2m-2 9 2 2"/>',
  phone: '<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M10 5h4m-3 14h2"/>',
  chat: '<path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5H4l1.5-3A8.5 8.5 0 1 1 21 11.5ZM8 10h9m-9 4h6"/>',
  ai: '<rect x="4" y="7" width="16" height="12" rx="3"/><path d="M12 7V3m-3 9v2m6-2v2M2 11v4m20-4v4"/>',
  doc: '<path d="M6 3h8l4 4v14H6zm8 0v5h4M9 12h6m-6 4h6"/>',
  bank: '<path d="m3 8 9-5 9 5zm2 3v7m5-7v7m4-7v7m5-7v7M3 21h18"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>',
  bag: '<path d="M5 8h14l2 13H3zM8 9V6a4 4 0 0 1 8 0v3"/>',
  link: '<path d="m10 13 4-4m-5 6-2 2a3.5 3.5 0 0 1-5-5l5-5a3.5 3.5 0 0 1 5 0m0 10a3.5 3.5 0 0 0 5 0l5-5a3.5 3.5 0 0 0-5-5l-2 2" transform="translate(1 1) scale(.92)"/>',
  truck: '<path d="M3 5h12v12H3zm12 5h4l3 4v3h-7"/><circle cx="7" cy="18" r="2" fill="white"/><circle cx="18" cy="18" r="2" fill="white"/>',
  bell: '<path d="M6 9a6 6 0 0 1 12 0v4l2 4H4l2-4zm4 11a2 2 0 0 0 4 0"/>',
  headphones: '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="12" width="5" height="8" rx="2"/><rect x="16" y="12" width="5" height="8" rx="2"/>',
  cursor: '<path d="m4 3 15 11-7 1-3 6z"/>',
  left: '<path d="m15 5-7 7 7 7"/>',
  right: '<path d="m9 5 7 7-7 7"/>',
  play: '<path d="m8 4 12 8-12 8z" fill="currentColor"/>',
  pause: '<path d="M9 5v14m6-14v14" stroke-width="3"/>',
  reset: '<path d="M4 10a8 8 0 1 1 2 8m-2-13v5h5"/>',
  expand: '<path d="M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5"/>'
};
const icon = name => `<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">${icons[name]}</svg>`;
const reveal = (html, at, tag = 'div') => `<${tag} class="reveal" data-at="${at}">${html}</${tag}>`;
const fields = (rows, start = .22) => `<dl class="fields">${rows.map(([label, value], i) =>
  reveal(`<dt>${label}</dt><dd>${value}</dd>`, start + i * .033)).join('')}</dl>`;
const checks = (items, start = .3) => `<ul class="checklist">${items.map((item, i) =>
  reveal(icon('check') + `<span>${item}</span>`, start + i * .065, 'li')).join('')}</ul>`;
const chip = (label, kind = '', at = .55) => `<span class="chip ${kind} reveal" data-at="${at}">${label}</span>`;
const chat = messages => `<div class="phone">${messages.map(([speaker, message, at]) =>
  `<div class="bubble ${speaker === 'Agente IA' ? 'agent' : ''} reveal" data-at="${at}"><b>${speaker}</b><div data-type data-text="${message}"><span aria-hidden="true">${message}</span><span class="typed"></span></div></div>`).join('')}</div>`;
const card = (title, glyph, body, style = '') => ({ title, glyph, body, style });
const order = 'ORD-00125';
const product = 'Audífonos Bluetooth';
const amount = 'Bs. 4.500';
const reference = '79456321';
const guide = '123456789';
const buyer = 'Nombre del comprador';
const shipping = 'MRW · Agencia Valencia';
const identity = [['Nombre completo', buyer], ['Cédula', 'V-XXXXXXXX'], ['Teléfono', '0412XXXXXXX']];
const destination = [['Estado', 'Carabobo'], ['Ciudad', 'Valencia'], ['Agencia de transporte', 'MRW · Valencia']];
const orderRows = [['Producto', product], ['Cantidad', '1'], ['Total', amount], ['Cliente', buyer], ['Transporte', 'MRW']];

// Each connection refers to a card in reading order, starting at zero. A third value marks a proposed integration.
const stages = [
  {
    short: 'Anuncio', title: 'Anuncio en Meta', group: 'Captación', duration: 10, glyph: 'ad',
    description: 'El comprador descubre los audífonos en Facebook o Instagram y abre una conversación desde el anuncio.',
    systems: ['Meta Ads', 'WhatsApp Business'],
    cards: [
      card('Facebook e Instagram', 'ad', `<div class="product">${icon('headphones')}</div><p><strong>Audífonos Bluetooth.</strong> Excelente calidad. Envíos a toda Venezuela.</p><button type="button" class="cta" data-origin="ad">COMPRAR POR WHATSAPP<span class="pointer" data-pointer>${icon('cursor')}</span></button>`, 'feature'),
      card('Clic del comprador', 'cursor', '<p>El comprador toca el botón del anuncio.</p>'),
      card('Abrir WhatsApp', 'phone', '<div class="phone"><p>Se abre el chat comercial.</p></div>'),
      card('Meta Ads', 'ad', '<p>Campaña de audífonos Bluetooth dirigida a Venezuela.</p>'),
      card('Enlace del anuncio', 'link', '<p>El botón dirige al número de WhatsApp Business.</p>'),
      card('WhatsApp Business', 'chat', '<p>Canal de atención del comercio.</p>')
    ], edges: [[3, 0], [0, 1, false, 20], [1, 2, false, 29], [3, 4], [4, 5], [5, 2, false, 33]]
  },
  {
    short: 'WhatsApp', title: 'Entrada a WhatsApp', group: 'Captación', duration: 11, glyph: 'chat',
    description: 'El comprador escribe su primera consulta y el agente virtual inicia la conversación.',
    systems: ['WhatsApp Business', 'Agente IA'],
    cards: [
      card('WhatsApp', 'phone', chat([['Cliente', 'Hola, quisiera información sobre los audífonos', .12]])),
      card('Respuesta del agente', 'chat', chat([['Agente IA', '¡Hola! Bienvenido. Con gusto te ayudo. ¿Qué información necesitas?', .35]]), 'feature'),
      card('Consulta abierta', 'user', '<p>El comprador puede preguntar por precio y disponibilidad.</p>'),
      card('WhatsApp Business', 'chat', '<p>Recibe el mensaje del cliente.</p>'),
      card('Agente IA', 'ai', '<p>Lee la consulta y prepara una respuesta.</p>'),
      card('Respuesta al chat', 'phone', '<p>El mensaje llega al teléfono del comprador.</p>')
    ], edges: [[0, 3], [3, 4], [4, 5], [1, 2], [0, 1], [5, 2]]
  },
  {
    short: 'Agente IA', title: 'Conversación con el agente IA', group: 'Captación', duration: 24, glyph: 'ai',
    description: 'El agente responde la consulta y reúne la información necesaria para preparar el pedido.',
    systems: ['Agente IA', 'WhatsApp Business'],
    cards: [
      card('Precio y disponibilidad', 'chat', chat([['Cliente', '¿Cuánto cuestan y tienen disponibilidad?', .07], ['Agente IA', 'Sí, tenemos disponibilidad. El precio es de 35 dólares o su equivalente en bolívares.', .20]]), 'feature'),
      card('Intención de compra', 'phone', chat([['Cliente', 'Perfecto, quiero comprar uno', .34], ['Agente IA', 'Excelente. Para preparar tu pedido necesito tus datos de envío', .46]])),
      card('Identificación', 'user', fields(identity, .53)),
      card('WhatsApp Business', 'chat', '<p>Entrega al agente el contexto de la conversación.</p>'),
      card('Agente IA', 'ai', '<p>Reúne los datos de envío y comprueba que estén completos.</p>'),
      card('Formulario de envío y compra', 'doc', fields([...destination, ['Producto', product], ['Cantidad', '1']], .63), 'feature')
    ], edges: [[0, 1], [1, 2], [0, 3], [3, 4], [4, 5], [2, 5]]
  },
  {
    short: 'Pedido', title: 'Creación del pedido preliminar', group: 'Pedido y pago', duration: 12, glyph: 'doc',
    description: 'n8n toma los datos del chat y coordina la creación de un borrador en Shopify. El pedido queda pendiente de pago.',
    systems: ['WhatsApp Business', 'n8n', 'Shopify'],
    cards: [
      card('Datos confirmados', 'user', `<p>${product} · 1 unidad</p><p>${shipping}</p>`),
      card('Pedido en preparación', 'doc', `<p>Referencia para el comprador</p><strong>${order}</strong>`),
      card('Estado del pedido', 'shield', chip('PENDIENTE DE PAGO', 'wait')),
      card('WhatsApp Business', 'chat', '<p>Envía los datos recopilados para preparar el borrador.</p>'),
      card('n8n · Orquestación', 'layers', `<p>Busca primero el identificador <strong>${order}</strong> y reutiliza el pedido si ya existe.</p>`),
      card(`PEDIDO ${order}`, 'bag', '<p>Shopify · Draft Order</p>' + fields(orderRows) + chip('PENDIENTE DE PAGO', 'wait'), 'feature')
    ], edges: [[0, 3], [3, 4], [4, 5], [5, 2], [0, 1], [1, 2]]
  },
  {
    short: 'Instrucciones', title: 'Instrucciones de pago', group: 'Pedido y pago', duration: 13, glyph: 'phone',
    description: 'El agente comparte los datos de Pago Móvil. El cliente cambia de WhatsApp a su aplicación bancaria.',
    systems: ['WhatsApp Business', 'Banco / Ubii'],
    cards: [
      card('WhatsApp', 'chat', chat([['Agente IA', 'Tu pedido está listo para confirmar', .08]])),
      card('Datos de Pago Móvil', 'doc', fields([['Banco', 'Banco receptor'], ['Teléfono', '0412XXXXXXX'], ['Cédula', 'V-XXXXXXXX'], ['Monto', amount], ['Pedido', order]]), 'feature'),
      card('Aplicación bancaria', 'phone', '<div class="phone"><p>El comprador abre su banca móvil e inicia la transferencia.</p></div>'),
      card('Shopify', 'bag', `<p>Borrador ${order}.</p>` + chip('PENDIENTE DE PAGO', 'wait', .15)),
      card('Agente IA', 'ai', '<p>Comparte el monto y los datos del receptor en el chat.</p>'),
      card('Banco / Ubii', 'bank', '<p>Medio receptor previsto para el Pago Móvil.</p>')
    ], edges: [[3, 4], [4, 1], [0, 1], [1, 2], [4, 5]]
  },
  {
    short: 'Pago móvil', title: 'Pago del cliente', group: 'Pedido y pago', duration: 12, glyph: 'bank',
    description: 'El cliente hace el Pago Móvil y comparte el comprobante. El pedido espera la confirmación del abono.',
    systems: ['Banco / Ubii', 'WhatsApp Business'],
    cards: [
      card('Aplicación bancaria', 'phone', '<div class="phone"><p>Pago Móvil procesado</p>' + fields([['Monto', amount], ['Referencia', reference]]) + chip('PAGO MÓVIL EXITOSO', 'ok', .33) + '</div>', 'feature'),
      card('Regreso a WhatsApp', 'chat', chat([['Cliente', 'Te envío el comprobante del Pago Móvil.', .43]])),
      card('Comprobante enviado', 'doc', fields([['Referencia', reference], ['Monto', amount]], .53)),
      card('Banco del comprador', 'bank', '<p>Procesa la transferencia.</p>'),
      card('WhatsApp Business', 'chat', '<p>Recibe el comprobante aportado por el cliente.</p>'),
      card('Pedido pendiente', 'shield', '<p>El despacho requiere un abono acreditado y conciliado.</p>' + chip('ESPERANDO ABONO', 'wait', .6))
    ], edges: [[0, 1], [1, 2], [0, 3], [2, 5], [3, 4], [4, 5]]
  },
  {
    short: 'Validación', title: 'Validación bancaria', group: 'Pedido y pago', duration: 16, glyph: 'shield',
    description: 'n8n compara el abono recibido con el pedido pendiente y comprueba que la referencia no se haya usado.',
    systems: ['Banco / Ubii', 'n8n'],
    note: 'Por confirmar: qué canal autorizado ofrece el proveedor. Puede ser API, webhook o correo integrable, según disponibilidad.',
    cards: [
      card('Comprobante aportado', 'doc', `<p>Referencia informada: <strong>${reference}</strong>.</p>`),
      card('Espera de conciliación', 'phone', '<p>El comprador espera la confirmación del comercio.</p>'),
      card('Confirmación del abono', 'shield', chip('PAGO VALIDADO', 'ok', .73), 'feature'),
      card('Banco · Abono recibido', 'bank', fields([['Monto recibido', amount], ['Referencia', reference], ['Fecha y hora', '04/12/2026 · 10:42 VET'], ['Cuenta receptora', '•••• 4215'], ['Pagador', 'Nombre disponible']], .16), 'integration'),
      card('n8n · Conciliación', 'layers', `<p><strong>${order}</strong> · ${amount} esperados</p>` + checks(['Monto correcto', 'Referencia no duplicada', 'Abono efectivamente acreditado'], .39), 'feature'),
      card('Resultado de validación', 'shield', '<p>Se vincula el abono con el pedido y se reserva la referencia para evitar reutilizarla.</p>' + chip('PAGO VALIDADO', 'ok', .7))
    ], edges: [[0, 1], [1, 2, false, 73], [3, 4, true], [4, 5, false, 58], [5, 2, false, 73]]
  },
  {
    short: 'Shopify', title: 'Confirmación en Shopify', group: 'Pedido y pago', duration: 13, glyph: 'bag',
    description: 'Con el abono validado, n8n registra el pago externo y completa el borrador en Shopify.',
    systems: ['n8n', 'Shopify', 'Integración Shopify–Dropi'],
    note: 'Por confirmar: si la integración acepta órdenes creadas desde borrador con pago externo.',
    cards: [
      card('Pedido del comprador', 'doc', `<p>Pedido <strong>${order}</strong></p>` + chip('PENDIENTE DE PAGO', 'wait', .1)),
      card('Confirmación del pago', 'shield', chip('PAGADA', 'ok', .58)),
      card('Próximo paso', 'box', '<p>El pedido pagado queda listo para pasar a preparación.</p>'),
      card('n8n · Pago externo', 'layers', `<p>Completa el Draft Order con la referencia <strong>${reference}</strong>.</p>`),
      card(`Shopify · ${order}`, 'bag', fields([...orderRows.slice(0, 4), ['Envío', shipping], ['Estado de pago', 'Pagada']]) + chip('ETIQUETA: PAGADO', 'ok', .57), 'feature'),
      card('Evento de orden pagada', 'link', '<p>Shopify entrega el evento a la integración configurada.</p>' + chip('INTEGRACIÓN POR CONFIRMAR', 'wait', .6), 'integration')
    ], edges: [[0, 1, false, 45], [1, 2, false, 63], [3, 4], [4, 1, false, 48], [4, 5, true, 65]]
  },
  {
    short: 'Dropi', title: 'Transmisión a Dropi', group: 'Preparación y entrega', duration: 19, glyph: 'box',
    description: 'La orden pagada pasa de Shopify a Dropi mediante el conector previsto, con los datos de envío y la modalidad sin recaudo.',
    systems: ['Shopify', 'Dropify / API', 'Dropi'],
    note: 'Por confirmar: conector compatible, campos admitidos y operaciones disponibles en Dropi.',
    cards: [
      card('Orden pagada', 'shield', `<p><strong>${order}</strong></p>` + chip('PAGADA', 'ok', .1)),
      card('Modalidad de entrega', 'doc', '<p><strong>Sin recaudo.</strong> El cliente ya pagó al comercio.</p>'),
      card('Preparación del pedido', 'box', '<p>Se verifica el producto y se prepara el despacho.</p>'),
      card('Shopify · Orden pagada', 'bag', fields([['Pedido', order], ['SKU', 'AUD-BT-01'], ['Cantidad', '1']], .15)),
      card('Integración · Dropify / API', 'link', fields([['Pedido', order], ['SKU', 'AUD-BT-01'], ['Cantidad', '1'], ...identity, ...destination, ['Modalidad', 'Sin recaudo']], .21), 'integration'),
      card('Dropi · Fulfillment', 'box', checks(['Recibe el pedido', 'Valida el producto', 'Verifica disponibilidad', 'Consulta costos', 'Descuenta de wallet si corresponde', 'Prepara el despacho'], .46), 'feature')
    ], edges: [[0, 1], [1, 2], [0, 3], [3, 4, true], [4, 5, true], [5, 2]]
  },
  {
    short: 'Guía', title: 'Generación de la guía', group: 'Preparación y entrega', duration: 15, glyph: 'truck',
    description: 'Dropi solicita el despacho a MRW. La guía vuelve desde la transportadora a Dropi, Shopify y n8n.',
    systems: ['Dropi', 'MRW / TEALCA / ZOOM', 'Shopify', 'n8n'],
    note: 'Por confirmar: cómo se recibe y sincroniza la guía de la transportadora.',
    cards: [
      card('Agencia seleccionada', 'user', `<p><strong>${shipping}</strong></p>`),
      card('Despacho', 'truck', '<p>La transportadora registra la encomienda.</p>'),
      card('Guía de transporte', 'doc', fields([['Empresa', 'MRW'], ['Guía', guide], ['Destinatario', buyer], ['Destino', 'Agencia Valencia']], .38) + reveal('<div class="barcode" aria-hidden="true"></div>', .57) + chip('DESPACHADO', 'ok', .65), 'feature'),
      card('Dropi · Solicitud logística', 'box', '<p>Envía la solicitud a la transportadora y recibe la guía.</p>'),
      card('Transportadoras', 'truck', '<p><strong>MRW</strong> · Seleccionada</p><p>TEALCA · ZOOM</p>' + chip('GUÍA EMITIDA', 'ok', .61)),
      card('Shopify y n8n', 'layers', `<p>Dropi devuelve la guía <strong>${guide}</strong> para actualizar el pedido y preparar el aviso al comprador.</p>`, 'integration')
    ], edges: [[0, 1], [1, 2], [3, 4, true], [4, 2], [4, 3, true, 63], [3, 5, true, 68]]
  },
  {
    short: 'Aviso', title: 'Notificación al cliente', group: 'Preparación y entrega', duration: 14, glyph: 'bell',
    description: 'n8n utiliza los datos de la guía para enviar al comprador el aviso de despacho por WhatsApp.',
    systems: ['n8n', 'WhatsApp Business', 'MRW'],
    cards: [
      card('Aviso de despacho', 'phone', chat([['Agente IA', '¡Tu pedido ha sido despachado!', .28]]), 'feature'),
      card('Datos de seguimiento', 'doc', fields([['Empresa', 'MRW'], ['Número de guía', guide], ['Destino', 'Agencia Valencia']], .37)),
      card('WhatsApp', 'chat', chat([['Agente IA', 'Puedes consultar el seguimiento de tu encomienda con este número de guía', .51]])),
      card('Guía registrada', 'truck', `<p><strong>${guide}</strong> · MRW</p>`),
      card('n8n · Notificación', 'layers', '<p>Prepara el mensaje con empresa, guía y destino.</p>'),
      card('WhatsApp Business', 'chat', '<p>Entrega el aviso al teléfono del cliente.</p>')
    ], edges: [[3, 4], [4, 5], [5, 2], [0, 1], [1, 2]]
  },
  {
    short: 'Entrega', title: 'Entrega del pedido', group: 'Preparación y entrega', duration: 18, glyph: 'check',
    description: 'La encomienda viaja a la agencia. MRW avisa cuando está lista para retiro y entrega físicamente el producto al comprador.',
    systems: ['MRW', 'WhatsApp Business'],
    cards: [
      card('Seguimiento del pedido', 'truck', checks(['Pedido recibido', 'Pago confirmado', 'En preparación', 'Despachado', 'En tránsito', 'Disponible para retiro', 'Entregado'], .12)),
      card('Aviso de retiro', 'phone', chat([['Agente IA', 'Tu pedido está disponible para retirar en la agencia seleccionada', .43]])),
      card('COMPRA COMPLETADA', 'check', reveal('<p>MRW entrega los audífonos en la agencia. El comprador recibe el producto en sus manos.</p>', .67) + chip('ENTREGADO AL CLIENTE', 'ok', .69), 'feature final-card'),
      card('MRW · En tránsito', 'truck', `<p>La guía <strong>${guide}</strong> se actualiza durante el traslado.</p>`),
      card('Agencia Valencia', 'box', chip('DISPONIBLE PARA RETIRO', 'ok', .43)),
      card(`Cierre · ${order}`, 'doc', '<p>Se registra el retiro de la encomienda por el cliente.</p>' + chip('ENTREGADO', 'ok', .69))
    ], edges: [[3, 4], [4, 1], [0, 1], [1, 2], [4, 5], [5, 2]]
  }
];

const byId = id => document.getElementById(id);
const flow = byId('flow');
const wires = byId('wires');
const seek = byId('seek');
const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
const diagramNodes = [
  [['Ve la publicidad', 'Facebook o Instagram'], ['Meta Ads', 'Muestra el anuncio', 'terminal']],
  [['Abre WhatsApp', 'Envía su consulta'], ['WhatsApp Business', 'Recibe el mensaje']],
  [['Confirma la compra', 'Envía datos y agencia'], ['Agente IA', 'Verifica datos de envío']],
  [['Recibe el pedido', 'ORD-00125 · Pendiente'], ['n8n → Shopify', 'Crea o reutiliza el borrador']],
  [['Consulta cómo pagar', 'Bs. 4.500 por Pago Móvil'], ['Agente IA → WhatsApp', 'Envía los datos de pago']],
  [['Paga y envía la captura', 'Pago Móvil'], ['Banco / Ubii → n8n', 'Avisa del abono acreditado', 'target']],
  [['Espera confirmación', 'Pedido pendiente'], ['¿Abono válido?', 'Importe y referencia', 'decision'], ['Mantener pendiente', 'Revisar o ignorar duplicado', 'exception']],
  [['Recibe confirmación', 'Pedido pagado'], ['n8n → Shopify', 'Registra el pago externo']],
  [['Espera el despacho', 'Pedido sin recaudo'], ['Shopify → Dropi', 'Valida SKU y disponibilidad', 'target']],
  [['Pedido despachado', 'MRW · Agencia Valencia'], ['Dropi → MRW → Dropi', 'Solicita y recibe la guía', 'target']],
  [['Recibe la guía', 'Sigue el envío en tránsito'], ['Dropi → Shopify y n8n', 'Sincroniza y avisa por WhatsApp', 'target']],
  [['Producto en manos', 'Compra completada', 'terminal'], ['MRW entrega', 'Registra el retiro', 'terminal']]
];
const starts = [0];
for (const stage of stages) starts.push(starts.at(-1) + stage.duration);
const total = starts.at(-1);
const clamp = value => Math.min(1, Math.max(0, value));
const formatTime = seconds => [Math.floor(seconds / 60), Math.floor(seconds) % 60]
  .map(value => String(value).padStart(2, '0')).join(':');
const stepButtons = stages.map(({ short, title }, i) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'step';
  button.setAttribute('aria-label', `Etapa ${i + 1}: ${title}`);
  button.innerHTML = `<span>${String(i + 1).padStart(2, '0')}</span>${short}`;
  button.addEventListener('click', () => jump(i));
  return button;
});
const diagramColumns = stepButtons.map((button, i) => {
  const column = document.createElement('div');
  column.className = 'diagram-column';
  column.append(button, ...diagramNodes[i].map(([label, detail, style = ''], lane) => {
    const node = document.createElement('div');
    node.className = `diagram-node ${style}`;
    renderNode(node, lane, label, detail);
    return node;
  }));
  return column;
});
byId('steps').append(...diagramColumns);
const linearSteps = stages.map((stage, i) => {
  const step = document.createElement('li');
  step.className = 'linear-step';
  step.innerHTML = `<span class="linear-number" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
    <div class="linear-card"><h3>${stage.title}</h3><p>${stage.description}</p></div>`;
  return step;
});
byId('linear-steps').append(...linearSteps);
let diagramRoutes;
let diagramColumnsCount = 0;
const originButtons = [...document.querySelectorAll('.entry-actions [data-origin]')];
const origins = {
  ad: ['Ve la publicidad', 'Pulsa Comprar por WhatsApp', 'Meta Ads'],
  cart: ['Carrito de la tienda', 'El comprador continúa a WhatsApp', 'Shopify'],
  direct: ['WhatsApp directo', 'El comprador abre el chat comercial', 'WhatsApp Business']
};
document.querySelectorAll('[data-icon]').forEach(element => {
  element.innerHTML = icon(element.dataset.icon);
});
seek.max = total;

let time = 0;
let playing = false;
let origin = null;
let stagePreview = false;
let stageIndex = -1;
let previousFrame;
let animationFrame = 0;
let lastSecond = -1;
let cards = [];
let reveals = [];
let messages = [];
let pointer;
let graphics;

function initGraphics() {
  if (!window.THREE) return null;
  const three = window.THREE;
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('webgl2', { alpha: true, antialias: true });
  if (!context) return null;
  const renderer = new three.WebGLRenderer({ canvas, context, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new three.Scene();
  const camera = new three.OrthographicCamera(0, 1, 0, -1, .1, 10);
  camera.position.z = 2;
  const disc = new three.CircleGeometry(2.6, 14);
  const materials = ['#2878d0', '#bd791b'].map(color => new three.MeshBasicMaterial({ color }));
  const mesh = new three.Mesh(disc, materials[0]);
  mesh.visible = false;
  scene.add(mesh);
  byId('diagram-particles').append(canvas);
  flow.dataset.renderer = 'three';
  canvas.addEventListener('webglcontextlost', event => {
    event.preventDefault();
    flow.dataset.renderer = 'svg';
    graphics = null;
    draw();
  });
  canvas.addEventListener('webglcontextrestored', () => {
    graphics = { renderer, scene, camera, materials, mesh };
    flow.dataset.renderer = 'three';
    resizeDiagramGraphics();
    layout();
  });
  return { renderer, scene, camera, materials, mesh };
}

function drawCard(item, i) {
  let at = i === 0 || i === 3 ? 0 : .045 + (i % 3) * .055;
  if (item.style.includes('final-card')) at = .67;
  return `<article class="card reveal ${item.style}" data-at="${at}">
    <h4>${icon(item.glyph)}${item.title}</h4><div class="card-body">${item.body}</div>
  </article>`;
}

function showStage(index) {
  stageIndex = index;
  const stage = stages[index];
  byId('stage-icon').innerHTML = icon(stage.glyph);
  byId('phase').textContent = stage.group.toUpperCase();
  const entry = index === 0 && origin ? origins[origin] : null;
  byId('stage-title').textContent = entry ? entry[0] : stage.title;
  byId('description').textContent = entry ? entry[1] + '. El flujo continúa en WhatsApp Business.' : stage.description;
  byId('systems').replaceChildren(...(entry ? [entry[2]] : stage.systems).map(name => {
    const tag = document.createElement('span');
    tag.className = 'tag';
    tag.textContent = name;
    return tag;
  }));
  const note = byId('stage-note');
  note.hidden = !stage.note;
  note.textContent = stage.note || '';
  byId('counter').textContent = `Etapa ${String(index + 1).padStart(2, '0')} de ${stages.length}`;
  byId('prev').disabled = index === 0;
  byId('next').disabled = index === stages.length - 1;
  stepButtons.forEach((button, i) => {
    diagramColumns[i].classList.toggle('active', i === index);
    for (const element of [button, linearSteps[i]]) {
      if (i === index) element.setAttribute('aria-current', 'step');
      else element.removeAttribute('aria-current');
    }
  });
  const items = [...stage.cards];
  if (entry && origin !== 'ad') {
    items[0] = card(entry[0], origin === 'cart' ? 'bag' : 'phone', `<p>${entry[1]}.</p>`, 'feature');
    items[1] = card('Entrada a WhatsApp', 'chat', '<p>El comprador pasa al chat comercial.</p>');
    items[3] = card(entry[2], 'link', '<p>Origen seleccionado para iniciar la conversación.</p>');
    items[4] = card('Canal de entrada', 'link', '<p>Dirige al número de atención del comercio.</p>');
  }
  byId('customer').innerHTML = items.slice(0, 3).map(drawCard).join('');
  byId('automation').innerHTML = items.slice(3).map((item, i) => drawCard(item, i + 3)).join('');
  cards = [...flow.querySelectorAll('.card')];
  reveals = [...flow.querySelectorAll('[data-at]')].map(element => ({ element, at: Number(element.dataset.at), shown: null }));
  messages = [...flow.querySelectorAll('[data-type]')].map(element => ({
    text: element.dataset.text,
    output: element.lastElementChild,
    at: Number(element.parentElement.dataset.at)
  }));
  pointer = flow.querySelector('[data-pointer]');
  layout(false);
}

function svgElement(name) {
  return document.createElementNS('http://www.w3.org/2000/svg', name);
}

function renderNode(node, lane, label, detail) {
  const role = ['Cliente', 'Backend', 'Excepción'][lane];
  node.innerHTML = `<span class="node-lane">${role}</span><strong>${label}</strong><small>${detail}</small>`;
}

function resizeDiagramGraphics() {
  if (!graphics) return;
  const map = byId('diagram-map');
  graphics.camera.right = diagramColumnsCount * 164;
  graphics.camera.bottom = -Math.ceil(diagramNodes.length / diagramColumnsCount) * 268;
  graphics.camera.updateProjectionMatrix();
  graphics.renderer.setSize(Math.max(1, map.clientWidth), Math.max(1, map.clientHeight), false);
}

function layoutDiagram() {
  const width = byId('diagram-map').clientWidth;
  const columns = [6, 4, 3, 2, 1].find(count => count * 160 <= width) || 1;
  if (columns !== diagramColumnsCount) {
    diagramColumnsCount = columns;
    diagramRoutes = buildDiagram(columns);
    svgDot = undefined;
  }
  resizeDiagramGraphics();
}

function buildDiagram(columns) {
  const svg = byId('diagram-wires');
  const columnWidth = 164;
  const rowHeight = 268;
  const gridRow = index => Math.floor(index / columns);
  const gridColumn = index => index % columns;
  const x = index => columnWidth * (gridColumn(index) + .5);
  const y = (index, laneY) => gridRow(index) * rowHeight + laneY;
  byId('steps').style.setProperty('--columns', columns);
  diagramColumns.forEach((column, index) => {
    column.style.gridRow = gridRow(index) + 1;
    column.style.gridColumn = gridColumn(index) + 1;
  });
  svg.setAttribute('viewBox', `0 0 ${columns * columnWidth} ${Math.ceil(diagramNodes.length / columns) * rowHeight}`);
  svg.setAttribute('preserveAspectRatio', 'none');
  svg.innerHTML = `<defs>
    <marker id="diagram-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M1 1 7 4 1 7" fill="none" stroke="#2878d0"/></marker>
    <marker id="diagram-target-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M1 1 7 4 1 7" fill="none" stroke="#a7681e"/></marker>
  </defs>`;
  function connection(points, target = false) {
    const path = svgElement('path');
    path.setAttribute('d', 'M' + points.map(point => point.join(',')).join(' L'));
    path.setAttribute('fill', 'none');
    path.setAttribute('stroke', target ? '#a7681e' : '#2878d0');
    path.setAttribute('stroke-width', '1.25');
    path.setAttribute('class', 'diagram-connection');
    path.setAttribute('marker-end', `url(#diagram-${target ? 'target-' : ''}arrow)`);
    if (target) path.setAttribute('stroke-dasharray', '4 3');
    svg.append(path);
    const length = points.slice(1).reduce((sum, [px, py], i) => sum + Math.hypot(px - points[i][0], py - points[i][1]), 0);
    return { path, points, length, target, fullPath: path.getAttribute('d') };
  }
  const decision = 6;
  const laneY = [69, 147];
  const rowHalfWidth = (column, row) => column === decision && row === 1 ? 69 : 64;
  function link(from, fromRow, to, toRow, target = false) {
    if (from === to) {
      return connection([[x(from), y(from, laneY[fromRow] + (fromRow ? -29 : 29))],
        [x(to), y(to, laneY[toRow] + (toRow ? -29 : 29))]], target);
    }
    const wraps = gridRow(from) !== gridRow(to);
    const start = x(from) + rowHalfWidth(from, fromRow);
    const end = x(to) - rowHalfWidth(to, toRow);
    const startY = y(from, laneY[fromRow]);
    const endY = y(to, laneY[toRow]);
    if (wraps) {
      const port = columns * columnWidth - 10;
      const next = String(to + 1).padStart(2, '0');
      caption(`Sigue ${next}`, port - 5, y(from, 252), 'row-link-caption', 'end');
      caption(next, 9, y(to, 19), 'row-link-caption');
      return [
        connection([[start, startY], [port, startY], [port, y(from, 255)]], target),
        connection([[9, y(to, 25)], [9, endY], [end, endY]], target)
      ];
    }
    const middle = (start + end) / 2;
    const points = [[start, startY]];
    if (startY !== endY) points.push([middle, startY], [middle, endY]);
    points.push([end, endY]);
    return connection(points, target);
  }
  const routes = [
    [link(0, 0, 1, 0)],
    [link(1, 0, 1, 1)],
    [link(1, 1, 2, 0), link(2, 0, 2, 1)],
    [link(2, 1, 3, 1), link(3, 1, 3, 0)],
    [link(3, 0, 4, 0)],
    [link(4, 0, 5, 0), link(5, 0, 5, 1, true)],
    [link(5, 1, 6, 1, true)],
    [link(6, 1, 7, 1)],
    [link(7, 1, 8, 1, true)],
    [link(8, 1, 9, 1, true)],
    [link(9, 1, 10, 1, true), link(10, 1, 10, 0)],
    [link(10, 0, 11, 0), link(11, 0, 11, 1)]
  ];
  connection([[x(decision), y(decision, 185)], [x(decision), y(decision, 201)]], true);
  link(4, 1, 4, 0);
  link(7, 1, 7, 0);
  function caption(label, px, py, className = 'diagram-caption', anchor = 'start') {
    const text = svgElement('text');
    text.setAttribute('x', px);
    text.setAttribute('y', py);
    text.setAttribute('class', className);
    text.setAttribute('text-anchor', anchor);
    text.textContent = label;
    svg.append(text);
  }
  caption('No', x(decision) + 8, y(decision, 197));
  caption('Sí', x(decision) + 70, y(decision, 138));
  return routes.map(parts => parts.flat());
}

function route(boxes, from, to) {
  const a = boxes[from];
  const b = boxes[to];
  const ax = (a.left + a.right) / 2;
  const bx = (b.left + b.right) / 2;
  const sameRow = Math.floor(from / 3) === Math.floor(to / 3);
  if (sameRow && Math.abs(from - to) === 1) {
    const height = a.top + 30 + (from > to ? 15 : 0);
    return [[from < to ? a.right : a.left, height], [from < to ? b.left : b.right, height]];
  }
  if (sameRow) {
    const height = a.bottom + 13;
    return [[ax, a.bottom], [ax, height], [bx, height], [bx, b.bottom]];
  }
  const startY = from < to ? a.bottom : a.top;
  const endY = from < to ? b.top : b.bottom;
  const midY = (startY + endY) / 2;
  // Offset diagonal routes near the lane caption and keep direct vertical links short.
  const startX = ax + (ax === bx ? 0 : 20);
  return [[startX, startY], [startX, midY], [bx, midY], [bx, endY]];
}

function pointAt(points, distance) {
  for (let i = 1; i < points.length; i++) {
    const [x, y] = points[i - 1];
    const [endX, endY] = points[i];
    const length = Math.hypot(endX - x, endY - y);
    if (!length) continue;
    if (distance > length && i < points.length - 1) {
      distance -= length;
      continue;
    }
    const ratio = clamp(distance / length);
    return [x + (endX - x) * ratio, y + (endY - y) * ratio, Math.atan2(endY - y, endX - x)];
  }
  return [...points.at(-1), 0];
}

function layout(render = true) {
  if (stageIndex < 0) return;
  const origin = flow.getBoundingClientRect();
  const boxes = cards.map(element => {
    const box = element.getBoundingClientRect();
    const offsetX = flow.scrollLeft - origin.left;
    // The entrance offset is excluded so the wires terminate at settled card edges.
    const offsetY = flow.scrollTop - origin.top - (element.dataset.visible === 'true' ? 0 : 3);
    return { top: box.top + offsetY, bottom: box.bottom + offsetY, left: box.left + offsetX, right: box.right + offsetX };
  });
  const padding = parseFloat(getComputedStyle(flow).paddingInlineStart);
  const width = Math.max(flow.clientWidth, flow.querySelector('.lane').offsetWidth + 2 * padding);
  const height = flow.clientHeight;
  wires.setAttribute('width', width);
  wires.setAttribute('height', height);
  wires.replaceChildren();
  stages[stageIndex].edges.forEach(([from, to, target]) => {
    const points = route(boxes, from, to);
    const path = svgElement('polyline');
    path.setAttribute('points', points.map(point => point.join(',')).join(' '));
    path.setAttribute('fill', 'none');
    path.setAttribute('stroke', target ? '#bd791b' : '#2878d0');
    path.setAttribute('stroke-width', '1.4');
    path.setAttribute('opacity', '.4');
    if (target) path.setAttribute('stroke-dasharray', '4 3');
    wires.append(path);
  });
  if (render) draw();
}

let activeArrow;
let svgDot;
function drawConnections(progress) {
  const routes = diagramRoutes[stageIndex];
  const position = Math.min(routes.length - .0001, progress * routes.length);
  const current = origin ? routes[Math.floor(position)] : undefined;
  if (current !== activeArrow) {
    if (activeArrow) {
      activeArrow.path.classList.remove('active');
      activeArrow.path.setAttribute('d', activeArrow.fullPath);
    }
    current?.path.classList.add('active');
    activeArrow = current;
  }
  const moving = current && !motionPreference.matches && !stagePreview && time < total;
  if (current && !moving) current.path.setAttribute('d', current.fullPath);
  if (graphics) graphics.mesh.visible = Boolean(moving);
  if (svgDot) svgDot.setAttribute('visibility', 'hidden');
  if (moving) {
    const distance = current.length * Math.max(.05, position % 1);
    const head = pointAt(current.points, distance);
    const visible = current.points.slice(0, 1);
    let travelled = 0;
    for (let i = 1; i < current.points.length; i++) {
      const [px, py] = current.points[i - 1];
      const [nx, ny] = current.points[i];
      travelled += Math.hypot(nx - px, ny - py);
      if (travelled >= distance) break;
      visible.push([nx, ny]);
    }
    visible.push(head.slice(0, 2));
    current.path.setAttribute('d', 'M' + visible.map(point => point.join(',')).join(' L'));
    const [x, y] = pointAt(current.points, Math.max(0, distance - 8));
    if (graphics) {
      graphics.mesh.material = graphics.materials[Number(current.target)];
      graphics.mesh.position.set(x, -y, 0);
    } else {
      if (!svgDot) {
        svgDot = svgElement('circle');
        svgDot.setAttribute('r', 3);
        byId('diagram-wires').append(svgDot);
      }
      svgDot.setAttribute('visibility', 'visible');
      svgDot.setAttribute('fill', current.target ? '#a7681e' : '#2878d0');
      svgDot.setAttribute('cx', x);
      svgDot.setAttribute('cy', y);
    }
  }
  if (graphics) graphics.renderer.render(graphics.scene, graphics.camera);
}

function draw() {
  const index = Math.max(0, starts.slice(0, -1).findLastIndex(start => start <= time));
  if (index !== stageIndex) showStage(index);
  const local = time - starts[index];
  const progress = !origin || motionPreference.matches || stagePreview ? 1 : local / stages[index].duration;
  reveals.forEach(item => {
    const shown = progress >= item.at;
    if (shown) item.element.style.opacity = item.at ? clamp((progress - item.at) / .035) : 1;
    if (shown !== item.shown) {
      item.shown = shown;
      item.element.dataset.visible = String(shown);
      item.element.style.visibility = shown ? 'visible' : 'hidden';
    }
    item.element.style.opacity = shown ? .22 + .78 * clamp((progress - item.at) / .045) : 0;
  });
  messages.forEach(({ text, output, at }) => {
    const count = Math.floor(text.length * clamp((progress - at) / .17));
    if (output.textContent.length !== count) output.textContent = text.slice(0, count);
  });
  if (pointer) pointer.dataset.pressed = String(Boolean(origin) && progress < .2);
  drawConnections(stagePreview ? 1 : local / stages[index].duration);
  seek.value = time;
  const second = Math.floor(time);
  if (second !== lastSecond) {
    const label = `${formatTime(time)} / ${formatTime(total)}`;
    byId('time').textContent = label;
    seek.setAttribute('aria-valuetext', label);
    lastSecond = second;
  }
}

function updatePlayButton() {
  const label = playing ? 'Pausar' : time >= total ? 'Repetir' : 'Reproducir';
  byId('play-label').textContent = label;
  byId('play-icon').innerHTML = icon(playing ? 'pause' : 'play');
  byId('prev').disabled = !origin || stageIndex === 0;
  byId('next').disabled = !origin || stageIndex === stages.length - 1;
  seek.disabled = !origin;
  stepButtons.forEach(button => { button.disabled = !origin; });
}

function frame(now) {
  animationFrame = 0;
  if (!playing) return;
  if (previousFrame !== undefined) {
    time = Math.min(total, time + Math.min(.1, (now - previousFrame) / 1000) * Number(byId('speed').value));
  }
  previousFrame = now;
  draw();
  if (time >= total) setPlaying(false);
  else animationFrame = requestAnimationFrame(frame);
}

function setPlaying(value) {
  playing = value;
  previousFrame = undefined;
  if (playing && !animationFrame) animationFrame = requestAnimationFrame(frame);
  if (!playing && animationFrame) {
    cancelAnimationFrame(animationFrame);
    animationFrame = 0;
  }
  updatePlayButton();
}

function jump(index) {
  if (!origin || index < 0 || index >= stages.length) return;
  // Paused navigation shows the whole stage. Playing navigation starts its animation.
  stagePreview = !playing;
  time = starts[index];
  previousFrame = undefined;
  draw();
  updatePlayButton();
}

function selectOrigin(source) {
  origin = source;
  time = 0;
  stagePreview = false;
  const entry = origins[source];
  renderNode(diagramColumns[0].children[1], 0, entry[0], entry[1]);
  renderNode(diagramColumns[0].children[2], 1, entry[2], 'Canal de entrada');
  originButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.origin === source)));
  byId('entry-status').textContent = `Flujo iniciado desde ${entry[0]}.`;
  showStage(0);
  setPlaying(true);
  draw();
}

originButtons.forEach(button => button.addEventListener('click', () => selectOrigin(button.dataset.origin)));
byId('customer').addEventListener('click', event => {
  if (event.target.closest('button[data-origin=ad]')) {
    selectOrigin('ad');
    byId('play').focus();
  }
});
byId('play').addEventListener('click', () => {
  if (!origin) {
    selectOrigin('ad');
    return;
  }
  if (!playing && time >= total) time = 0;
  stagePreview = false;
  setPlaying(!playing);
  draw();
});
byId('prev').addEventListener('click', () => jump(stageIndex - 1));
byId('next').addEventListener('click', () => jump(stageIndex + 1));
byId('reset').addEventListener('click', () => {
  origin = null;
  time = 0;
  stagePreview = false;
  renderNode(diagramColumns[0].children[1], 0, ...diagramNodes[0][0]);
  renderNode(diagramColumns[0].children[2], 1, ...diagramNodes[0][1]);
  originButtons.forEach(button => button.setAttribute('aria-pressed', 'false'));
  byId('entry-status').textContent = 'Pulsa Reproducir para empezar desde el anuncio o elige otra entrada.';
  showStage(0);
  setPlaying(false);
  draw();
});
seek.addEventListener('input', () => {
  if (!origin) return;
  stagePreview = false;
  time = Number(seek.value);
  previousFrame = undefined;
  if (time >= total) setPlaying(false);
  draw();
  updatePlayButton();
});
motionPreference.addEventListener('change', () => {
  if (motionPreference.matches) setPlaying(false);
  draw();
});

const player = byId('player');
const fullscreenButton = byId('fullscreen');
function updateFullscreen() {
  const expanded = player.classList.contains('expanded');
  const fullscreen = expanded || document.fullscreenElement === player;
  document.body.classList.toggle('diagram-expanded', expanded);
  fullscreenButton.setAttribute('aria-pressed', String(fullscreen));
  byId('fullscreen-label').textContent = fullscreen ? 'Salir de pantalla completa' : 'Pantalla completa';
}
fullscreenButton.addEventListener('click', async () => {
  if (document.fullscreenElement === player) {
    await document.exitFullscreen();
  } else if (player.classList.contains('expanded')) {
    player.classList.remove('expanded');
  } else if (player.requestFullscreen) {
    try {
      await player.requestFullscreen();
    } catch {
      player.classList.add('expanded');
    }
  } else {
    player.classList.add('expanded');
  }
  updateFullscreen();
});
document.addEventListener('fullscreenchange', updateFullscreen);
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && player.classList.contains('expanded')) {
    player.classList.remove('expanded');
    updateFullscreen();
    fullscreenButton.focus();
  }
});

flow.dataset.renderer = 'svg';
layoutDiagram();
try {
  graphics = initGraphics();
  resizeDiagramGraphics();
} catch (error) {
  console.warn('No se pudo iniciar WebGL. Se usará la animación SVG.', error);
}
new ResizeObserver(() => layout()).observe(flow);
new ResizeObserver(() => {
  layoutDiagram();
  resizeDiagramGraphics();
  draw();
}).observe(byId('diagram-map'));
draw();
setPlaying(playing);
