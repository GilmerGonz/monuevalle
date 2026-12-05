# Dropshipping Venezuela

Demostración interactiva de un pedido de audífonos Bluetooth desde Meta Ads hasta el retiro en una agencia MRW. Incluye las doce etapas del recorrido y dos carriles sincronizados para la experiencia del comprador y la automatización interna.

El diagrama principal recorre todo el pedido en carriles de cliente y backend. El rombo de validación bancaria muestra qué ocurre ante un abono válido o una excepción. La etapa activa se destaca en el diagrama y sus tarjetas animadas aparecen debajo.

Usa **Pantalla completa** para ampliar el reproductor y **Esc** para volver. Las doce etapas se distribuyen en filas según el ancho disponible. Cada fila avanza de izquierda a derecha. La referencia «Sigue» indica en qué etapa empieza la fila inferior. Debajo del mapa, el diagrama lineal reúne los mismos pasos en una secuencia vertical.

## Abrir y alojar

- **Sin servidor ni internet.** Abre `index.html` en Chrome o Edge. Conserva `styles.css`, `app.js` y la carpeta `assets/` junto al archivo.
- **En una página web.** Publica los mismos archivos en un alojamiento estático y abre la URL de `index.html`. Para una vista previa local por HTTP, ejecuta `py -m http.server 8000` desde la carpeta y visita `http://localhost:8000`.

Pulsa **Reproducir** para ver el recorrido completo desde el anuncio. También puedes iniciar con Comprar por WhatsApp, continuar desde el carrito o abrir WhatsApp directo. Una sola flecha se destaca a la vez. La reproducción dura 2 min 57 s a velocidad 1×. Puedes pausar, cambiar la velocidad, arrastrar el control de tiempo o elegir una etapa. Reiniciar vuelve al comienzo. La preferencia de movimiento reducido desactiva el desplazamiento del punto y muestra las tarjetas completas.

## Alcance

- Los montos, identidades y referencias son datos de ejemplo. Los estados verdes corresponden a la simulación.
- Las conexiones discontinuas son integraciones objetivo. Queda por confirmar el canal bancario autorizado, la aceptación en Dropify o en el conector API de órdenes pagadas desde un borrador, las operaciones disponibles en Dropi y el retorno de la guía.
- El comprobante del comprador mantiene el pedido pendiente. La simulación muestra que se exige monto correcto, referencia única y abono efectivamente acreditado antes de completar la orden en Shopify. El identificador del pedido se conserva de principio a fin para detectar duplicados.

## Archivos

- `index.html` contiene la estructura, los controles y el glosario.
- `styles.css` define el diseño adaptable y las tarjetas vectoriales.
- `app.js` contiene el guion, la reproducción y las conexiones. Three.js dibuja las partículas con cámara ortográfica. SVG conserva la animación de conexiones y partículas si WebGL no está disponible.
- `assets/` incluye Three.js r160.1 y su licencia MIT para uso local. [Referencia de la cámara ortográfica](https://threejs.org/docs/#api/en/cameras/OrthographicCamera).
