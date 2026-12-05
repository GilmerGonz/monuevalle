# Infraestructura de dropshipping en Venezuela

## Alcance

Arquitectura propuesta para vender por WhatsApp, cobrar por Pago Móvil y despachar con Dropi y una transportadora local. El recorrido empieza cuando el cliente ve un anuncio y termina cuando recibe la encomienda. La demostración web de este repositorio ilustra el proceso. La puesta en producción requiere cuentas, credenciales y pruebas de integración.

La primera versión puede operar con conciliación bancaria y envío logístico asistidos. La automatización completa depende de que el banco confirme el abono mediante un canal autorizado y de que el conector de Dropi admita pedidos prepagados desde Shopify con modalidad **sin recaudo**.

## Arquitectura

```mermaid
flowchart LR
    A["Meta Ads / carrito Shopify / chat directo"] --> B["WhatsApp Business"]
    B <--> C["n8n · atención y orquestación"]
    C <--> D[("Base operativa")]
    C --> E["Shopify · pedido pendiente"]
    C --> F["Banco o proveedor · Pago Móvil"]
    F --> G{"Abono acreditado y conciliado"}
    G -->|Pendiente o discrepancia| H["Revisión y seguimiento"]
    G -->|Validado| I["Shopify · pedido pagado"]
    I --> J["Dropify o conector autorizado"]
    J --> K["Dropi · despacho sin recaudo"]
    K --> L["Transportadora · guía y entrega"]
    L --> K
    K --> C
    C --> E
    C --> B
```

| Componente | Responsabilidad |
| --- | --- |
| Meta Ads | Capta clientes desde Facebook e Instagram y los dirige al chat comercial. |
| WhatsApp Business Platform | Recibe consultas y entrega los avisos del pedido. |
| Agente IA | Responde con datos del catálogo, recopila información y deriva excepciones a un operador. |
| n8n | Ejecuta los flujos, llama a los proveedores, retoma tareas pendientes y registra cada transición. |
| Base operativa | Guarda el vínculo entre el chat, la orden, el abono y la guía. Controla duplicados y conserva el historial. |
| Shopify | Administra catálogo, precios, borradores, pedidos y estado comercial. |
| Banco o proveedor de pago | Confirma el origen, monto y estado del abono. |
| Dropify o conector autorizado | Transmite los pedidos aptos a Dropi y devuelve los datos logísticos cuando lo permite la integración. |
| Dropi y transportadora | Preparan la orden, generan la guía, actualizan el tránsito y entregan el paquete. |

## Recorrido completo

| Etapa | Qué sucede | Registro o control |
| --- | --- | --- |
| 1. Captación | El cliente ve el anuncio y abre WhatsApp. También puede llegar desde el carrito o escribir directamente. | Asociar el origen y el SKU cuando estén disponibles. El procesamiento empieza con el mensaje recibido. |
| 2. Conversación | El cliente envía su consulta. WhatsApp entrega el evento a n8n. | Registrar el ID del mensaje y descartar reenvíos del mismo evento. |
| 3. Confirmación de compra | El agente revisa el producto y recopila variante, cantidad, destinatario, teléfono y destino. Solicita la cédula si el proveedor la exige. | El cliente confirma el resumen. Validar precio y disponibilidad en una fuente autorizada. |
| 4. Pedido preliminar | n8n crea un identificador interno y guarda el borrador en Shopify. | Guardar ambos identificadores, el monto exacto en bolívares y la modalidad de entrega. |
| 5. Instrucciones de pago | WhatsApp envía al cliente el total, los datos del comercio y la referencia interna. | Mantener el pedido pendiente y registrar el monto informado. |
| 6. Pago Móvil | El cliente paga y comparte la referencia bancaria. Puede adjuntar una captura. | Guardar la referencia como dato de búsqueda. Una captura por sí sola mantiene el pedido pendiente. |
| 7. Conciliación | n8n consulta el canal bancario autorizado o un operador confirma el abono. | Verificar moneda, monto, cuenta receptora, estado acreditado e identificador de la transacción. Un abono solo puede aplicarse a un pedido. |
| 8. Confirmación comercial | Después de conciliar, n8n completa el borrador o registra el pago externo según el estado de la orden en Shopify. | Guardar el ID de la orden definitiva y comprobar que figura como pagada antes de transferirla a logística. |
| 9. Envío a Dropi | El conector transmite el pedido pagado, las variantes y la dirección o agencia. | Verificar SKU, disponibilidad, costos de despacho y modalidad **sin recaudo**. Registrar el ID devuelto por Dropi. |
| 10. Guía | Dropi y la transportadora generan la guía. La integración o el operador la devuelve al sistema. | Asociar transportadora, número de guía y fecha del último estado. Actualizar Shopify si el canal lo permite. |
| 11. Seguimiento | WhatsApp avisa del despacho y, si hay datos disponibles, del estado en tránsito o listo para retiro. | Enviar cada aviso una vez por cambio de estado. Usar una plantilla aprobada cuando corresponda. |
| 12. Entrega | La transportadora confirma la entrega física o el retiro en agencia. | Cerrar la orden como entregada con evidencia logística. Si hay devolución o incidencia, conservar el último estado y abrir revisión. |

## Datos y transiciones

Mantener tres estados separados para que un atraso logístico no cambie el estado financiero del pedido.

| Registro | Datos mínimos | Estados esperados |
| --- | --- | --- |
| Pedido | ID interno, origen, SKU, cantidad, monto, moneda, destino, ID de borrador e ID de orden en Shopify | Borrador → pendiente de pago → pagado, o cancelado |
| Pago | Proveedor, referencia, identificador del abono, monto, moneda, receptor, fecha de acreditación e ID de pedido | Pendiente → conciliado, o en revisión |
| Despacho | ID de Dropi, modalidad de recaudo, transportadora, guía, fecha y último evento | Pendiente → despachado → en tránsito → disponible para retiro cuando aplique → entregado, o incidencia |

- **Pedido único.** Identificar cada compra con un ID interno. Guardar los IDs externos y consultarlos antes de repetir una creación que haya quedado sin respuesta.
- **Abono único.** Reservar el identificador de transacción del proveedor al conciliar. Una referencia con coincidencia ambigua o un monto distinto queda en revisión.
- **Despacho único.** Liberar el pedido únicamente cuando el pago esté conciliado y Shopify confirme la orden pagada. Ante un tiempo de espera del conector, consultar si Dropi ya creó la orden antes de reenviar.
- **Eventos repetidos o desordenados.** Registrar evento, proveedor y fecha. Aplicar solo transiciones válidas. Un aviso antiguo de tránsito no revierte una entrega confirmada.

## Despliegue y operación

1. **Entornos.** Usar pruebas y producción con credenciales separadas. Para producción, alojar n8n con HTTPS y una base persistente. PostgreSQL es una opción propuesta para el registro operativo.
2. **Conexiones.** Configurar WhatsApp Business Platform, una aplicación con permisos mínimos en Shopify y los accesos concedidos por el proveedor bancario y Dropi. Verificar las firmas o credenciales de los eventos entrantes según el proveedor.
3. **Datos sensibles.** Guardar secretos en el gestor de credenciales. Restringir el acceso a datos de clientes y limitar su presencia en los historiales de ejecución. Evitar guardar capturas cuando la referencia bancaria sea suficiente. Establecer respaldos y probar la restauración.
4. **Operación diaria.** Revisar pedidos pendientes, abonos sin conciliar, pedidos pagados sin guía y envíos sin actualización. Registrar quién aprobó manualmente un pago, corrigió un dato o reintentó un despacho.
5. **Fallos de proveedores.** Reintentar errores transitorios con espera progresiva. Pasar a revisión los errores de monto, inventario, destinatario o modalidad de recaudo. Guardar un historial que permita retomar desde el último estado confirmado.

## Validación antes de operar

| Prueba | Resultado esperado |
| --- | --- |
| Conciliación bancaria | El canal autorizado devuelve un abono acreditado y permite asociarlo al pedido. Si no hay acceso, un operador valida en el canal bancario. Mercantil documenta una API de búsqueda para empresas afiliadas. El acceso para Ubii u otro proveedor requiere confirmación directa. |
| Pago parcial, falso o duplicado | El pedido queda en revisión y no se envía a Dropi. Reenviar el mismo evento no genera un segundo registro financiero. |
| Borrador pagado fuera de Shopify | Shopify conserva la orden definitiva como pagada y el conector reconoce esa orden de prueba. |
| Pedido sin recaudo | Dropi y la transportadora muestran la modalidad correcta. El comprador recibe el paquete sin un segundo cobro. |
| Guía y entrega | La guía queda vinculada a la orden. Se envía el aviso de despacho y la confirmación logística permite cerrar el pedido. |

Empezar con un SKU y una transportadora, por ejemplo MRW si está disponible para ese pedido. Ejecutar primero un pedido piloto supervisado desde WhatsApp hasta la entrega. Habilitar la conciliación automática cuando la prueba bancaria pase y activar el despacho automático cuando se confirme el flujo sin recaudo y la prevención de duplicados.

## Referencias oficiales

- [Meta · Anuncios que abren WhatsApp](https://secure.facebook.com/business/business-messaging/whatsapp/ads-that-click-to-whatsapp/tips?locale=es_LA)
- [n8n · Integración con WhatsApp Business Cloud](https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.whatsapp/)
- [Shopify · Completar un borrador](https://shopify.dev/docs/api/admin-graphql/latest/mutations/draftOrderComplete)
- [Shopify · Registrar un pago externo](https://shopify.dev/docs/api/admin-graphql/latest/mutations/orderMarkAsPaid)
- [Mercantil · Búsqueda integrada de transacciones](https://apiportall.mercantilbanco.com/mercantil-banco/produccion/product/35262)
- [Dropi Venezuela · Integraciones](https://dropi.co/ve/integraciones)
- [Shopify App Store · Multi-Dropify](https://apps.shopify.com/multi-dropify?locale=es)
