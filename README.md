# Mi Oficio

**Cada pega, cuentas claras.** Portada para el piloto de Mi Oficio en Chile. HTML, CSS y JavaScript estáticos. Usa rutas relativas, sin instalación, analítica, llamadas a la API ni almacenamiento de formularios.

![Portada de Mi Oficio](assets/portada.jpg)

## Probar en local

Ejecuta `python3 -m http.server 3000 --bind 127.0.0.1` desde la raíz y abre [la portada](http://127.0.0.1:3000/) o [la demo](http://127.0.0.1:3000/demo/). Usa HTTP para cargar los símbolos SVG y la tipografía.

- `index.html` contiene el recorrido, la invitación al piloto, la sección de tiendas y las preguntas frecuentes. `styles.css` incluye la adaptación móvil y la preferencia de movimiento reducido.
- `landing.js` controla el menú, las cuatro funciones de ejemplo y el mensaje para participar.
- `demo/index.html` adapta la demo de Mi Oficio de la revisión 9c2a471. Usa los recursos de marca de `../assets/` y permite volver a la portada desde el logotipo. Mantener ambas carpetas juntas. Los cambios se pierden al recargar. Reiniciar restablece las pantallas. La demo permite copiar un presupuesto y no procesa pagos ni envía mensajes.
- `assets/` reúne seis capturas WebP de la demo, los dibujos del producto, la imagen social de 1200 × 630 y recursos locales con sus licencias de [Manrope](assets/Manrope.txt) y [Lucide](assets/Lucide.txt).

La identidad del bolsillo de trabajo reúne libreta y lápiz. La marca usa tinta (#102F31), petróleo (#005C55), lima (#CEF763), menta (#DDF4EB) y papel (#FAF9F2). Usar la versión principal en fondos claros y la inversa sobre el bolsillo.

Se tomó como referencia la estructura de la landing de Somos Apoderados en su revisión 3cc4a8a. Mantener separados los contactos, dominios, datos e invitaciones de ambos productos. Al actualizar la demo, usar solo la maqueta con información ficticia. Renovar capturas y textos alternativos si cambian las pantallas.

## Preparar el piloto

El piloto está en preparación. Hoy la persona puede indicar su oficio y copiar un mensaje para responder a quien la invitó. Si el navegador bloquea el portapapeles aparece el texto seleccionable. No hay registro, lista de espera ni envío automático.

Para recibir solicitudes por correo, configura la dirección pública confirmada en `data-email` del bloque `.request` de `index.html`. Si tiene valor, el botón prepara un borrador mediante `mailto` y muestra el contacto por si no se abre el cliente de correo. El envío lo confirma la persona. Antes de convocar públicamente, definir quién responde, condiciones, tratamiento de datos y disponibilidad. No pedir datos de clientes reales en la demo.

## Publicación y tiendas

Para habilitar el sitio sigue la [guía de GitHub Pages y Cloudflare DNS](docs/publicacion.md). La portada puede servirse desde una subruta. Al confirmar el dominio de producción, configurar HTTPS, URL canónica, `og:url` y URL absoluta de `og:image`. Validar la tarjeta al compartir. El repositorio no fija dominio ni automatiza el despliegue.

Google Play y App Store se anuncian como próximas. Cuando se publique cada versión, sustituir únicamente su aviso en `#tiendas` por el enlace oficial verificado. Ajustar el texto y las preguntas frecuentes, comprobar en un dispositivo y mantener la otra tienda pendiente mientras corresponda.

## Verificación antes de integrar

1. Ejecutar `node --check landing.js` y `git diff --check`. Comprobar en móvil y escritorio que no hay desbordamiento ni recursos rotos.
2. Recorrer el menú con teclado, cerrarlo con Escape y comprobar los enlaces internos bajo la cabecera. Probar las cuatro funciones y verificar que solo una está seleccionada.
3. Abrir la demo, seleccionar Instalación eléctrica y comprobar que quedan $200.000 por cobrar. Volver a la portada desde el logotipo.
4. Probar la solicitud con y sin permisos de portapapeles. Si hay correo configurado, comprobar el borrador sin enviarlo.
5. Revisar los cinco desplegables, la navegación con teclado, contraste, movimiento reducido y los dos avisos de tiendas. Repetir las pruebas automáticas de accesibilidad tras cambiar la portada.
