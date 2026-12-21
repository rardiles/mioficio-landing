# Publicar la portada con GitHub Pages y Cloudflare DNS

La portada del piloto usa archivos estáticos. GitHub Pages sirve los archivos y emite el certificado. Cloudflare administra el DNS. El registrador mantiene la inscripción y delega la zona. Este procedimiento supone un dominio .cl nuevo y el repositorio de proyecto `rardiles/mioficio-landing`.

Mantener la aplicación comercial, el inicio de sesión, los pagos y los datos reales en infraestructura aparte. Antes de cambiar la finalidad del sitio revisar los [límites de uso de GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits), que excluyen el uso como alojamiento gratuito para operar un negocio, facilitar transacciones comerciales o prestar un SaaS comercial.

## 1. Delegar la zona

1. Confirmar la inscripción y el pago en [NIC Chile](https://www.nic.cl/) o con el registrador elegido.
2. Agregar el dominio raíz en Cloudflare. Guardar los dos servidores de nombres que Cloudflare asigna a esa zona. Si existen registros de correo, servicios u otras verificaciones, comprobar que se copiaron antes de cambiar los servidores. Si hay DNSSEC activo, seguir la [guía de migración de Cloudflare](https://developers.cloudflare.com/dns/zone-setups/full-setup/setup/).
3. En el registrador elegir servidores DNS, reemplazar la delegación por el par asignado y guardar. No usar redirección web. Si el dominio ya usa los servidores de la zona correcta, omitir este cambio.
4. Esperar a que la zona aparezca como **Active** en Cloudflare.

## 2. Verificar el dominio y preparar Pages

1. En la [configuración personal de GitHub Pages](https://github.com/settings/pages) elegir **Add a domain** e ingresar el dominio raíz sin protocolo ni ruta.
2. En Cloudflare, **DNS → Records**, crear el TXT indicado por GitHub. Para la cuenta personal rardiles, el nombre relativo habitual es `_github-pages-challenge-rardiles`. Copiar el valor único mostrado por GitHub. No repetir el sufijo de la zona. Volver a GitHub, pulsar **Verify** y conservar el TXT.
3. Con la portada integrada en `main`, abrir [Settings → Pages del repositorio](https://github.com/rardiles/mioficio-landing/settings/pages). Seleccionar **Deploy from a branch**, rama `main`, carpeta `/ (root)` y guardar. Comprobar el despliegue de Pages en Actions.
4. En **Custom domain** guardar el dominio raíz. GitHub genera el archivo `CNAME` en la rama de publicación. Si las reglas de la rama impiden ese commit, introducir el archivo por PR con una sola línea que contenga el dominio raíz y comprobar después la configuración en Pages. Mantenerlo en actualizaciones posteriores.
5. Configurar el destino en GitHub antes de apuntar el tráfico web. El chequeo de DNS puede quedar pendiente hasta el siguiente paso.

## 3. Apuntar la web

En Cloudflare, **DNS → Records**, configurar estos cinco registros con TTL automático y [DNS only](https://developers.cloudflare.com/dns/proxy-status/) (nube gris). Cada IP va en su propio registro.

| Tipo | Nombre | Destino |
| --- | --- | --- |
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | rardiles.github.io |

El destino de `www` no incluye protocolo ni ruta del repositorio. Revisar los A, AAAA o CNAME incompatibles en la raíz y en `www` antes de sustituirlos. Evitar comodines. Conservar MX, TXT y otros servicios. No apuntar aquí los subdominios de la aplicación o la API.

## 4. Confirmar HTTPS

- Esperar a que Pages valide el DNS y emita el certificado. Activar **Enforce HTTPS** cuando esté disponible. Los cambios DNS y la opción HTTPS pueden tardar hasta 24 horas cada uno.
- Confirmar que la raíz sirve la portada, `www` redirige al dominio raíz y que las antiguas rutas `/demo/` y `/demo/index.html` devuelven HTTP 404. Si hay una caché intermedia activa, comprobar que ya no sirva la versión anterior. Verificar el certificado y los recursos en móvil.
- Tras confirmar la URL definitiva, ajustar la URL canónica, `og:url` y la URL absoluta de `og:image` en un PR. Comprobar el enlace compartido.
- Si se retira la portada, quitar primero los registros web que apuntan a Pages antes de desvincular el dominio o desactivar el servicio.

## Referencias

- [Verificar un dominio en GitHub](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages)
- [Administrar un dominio y consultar las IP oficiales de GitHub Pages](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)
