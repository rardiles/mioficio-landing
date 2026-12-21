# Mi Oficio

**Cada pega, cuentas claras.** Portada para el piloto de Mi Oficio en Chile. HTML, CSS y JavaScript estáticos. Usa rutas relativas, sin instalación, analítica, llamadas a la API ni almacenamiento de formularios.

![Portada de Mi Oficio](assets/portada.jpg)

## Probar en local

Ejecuta `python3 -m http.server 3000 --bind 127.0.0.1` desde la raíz y abre [la portada](http://127.0.0.1:3000/). Usa HTTP para cargar los símbolos SVG y la tipografía.

- `index.html` contiene el recorrido, la invitación al piloto, la sección de tiendas y las preguntas frecuentes. `styles.css` incluye la adaptación móvil y la preferencia de movimiento reducido.
- `landing.js` controla el menú, las cuatro funciones de ejemplo y el mensaje para participar.
- `assets/` reúne seis capturas WebP con datos ficticios, los dibujos del producto, la imagen social de 1200 × 630 y recursos locales con sus licencias de [Manrope](assets/Manrope.txt) y [Lucide](assets/Lucide.txt).

La identidad del bolsillo de trabajo reúne libreta y lápiz. La marca usa tinta (#102F31), petróleo (#005C55), lima (#CEF763), menta (#DDF4EB) y papel (#FAF9F2). Usar la versión principal en fondos claros y la inversa sobre el bolsillo.

Se tomó como referencia la estructura de la landing de Somos Apoderados en su revisión 3cc4a8a. Mantener separados los contactos, dominios, datos e invitaciones de ambos productos. Al actualizar las capturas, usar información ficticia y revisar los textos alternativos. El prototipo ejecutable se mantiene fuera de este repositorio público.

## Preparar el piloto

El piloto está en preparación. La persona indica su oficio y prepara un correo dirigido a `mioficiocl@gmail.com`. El botón abre un borrador mediante `mailto` y el contacto queda visible por si no se abre el cliente de correo. El envío lo confirma la persona. No hay registro, lista de espera ni envío automático.

La dirección pública está en `data-email` del bloque `.request` de `index.html`. Si se deja vacía, la portada vuelve a copiar un mensaje para quien invitó a la persona. Antes de convocar públicamente, definir quién responde, condiciones, tratamiento de datos y disponibilidad. No solicitar datos de clientes en la portada.

## Publicación y tiendas

GitHub Pages publica desde la raíz de `main`. [CNAME](CNAME) configura el dominio personalizado. El archivo vacío `.nojekyll` indica a Pages que sirva los archivos estáticos sin procesarlos con Jekyll. No da privacidad ni restringe accesos. Publicar únicamente recursos aptos para difusión pública. Consultar la [guía de GitHub Pages y Cloudflare DNS](docs/publicacion.md).

Google Play y App Store se anuncian como próximas. Cuando se publique cada versión, sustituir únicamente su aviso en `#tiendas` por el enlace oficial verificado. Ajustar el texto y las preguntas frecuentes, comprobar en un dispositivo y mantener la otra tienda pendiente mientras corresponda.

## Verificación antes de integrar

1. Ejecutar `node --check landing.js` y `git diff --check`. Comprobar en móvil y escritorio que no hay desbordamiento ni recursos rotos.
2. Recorrer el menú con teclado, cerrarlo con Escape y comprobar los enlaces internos bajo la cabecera. Probar las cuatro funciones y verificar que solo una está seleccionada.
3. Comprobar que `/demo/` y `/demo/index.html` devuelven HTTP 404 y que los enlaces de la portada llevan a secciones existentes.
4. Probar la solicitud del piloto: indicar un oficio, preparar el borrador dirigido a `mioficiocl@gmail.com` y no enviarlo. Comprobar que el contacto aparece si el cliente de correo no se abre. Si `data-email` queda vacío, probar también la copia con y sin permisos de portapapeles.
5. Revisar los cinco desplegables, la navegación con teclado, contraste, movimiento reducido y los dos avisos de tiendas. Repetir las pruebas automáticas de accesibilidad tras cambiar la portada.
