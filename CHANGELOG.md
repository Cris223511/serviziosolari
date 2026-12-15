# Historial de cambios

Este documento recoge los cambios importantes del sitio de Solar Servizi, antes Servizi Solari, de la versión más reciente a la más antigua. Cada versión publicada tiene además su entrada en las [releases del repositorio](https://github.com/Cris223511/solarservizi/releases).

El formato sigue la convención de [Keep a Changelog](https://keepachangelog.com/es/) y el versionado es [semántico](https://semver.org/lang/es/). El primer número marca los cambios mayores, el segundo las funciones nuevas y el tercero las correcciones.

## 1.1.0 (2026-12-15)

- **Nombre nuevo de la empresa.** Servizi Solari SRLS pasa a llamarse Solar Servizi SRLS. El cambio se aplica en las cuatro páginas, en el título de la pestaña, en el encabezado, en el aviso de cookies, en el pie de página y en el texto del enlace a Facebook.
- **Logo de la pantalla de carga.** La imagen con el nombre se rehízo con «SOLAR» y «SERVIZI SRLS», con las mismas tipografías, colores y posición del original. Pasa de 9922 a 2000 píxeles y de 1 MB a 300 KB.
- **Imágenes renombradas y más livianas.** El ícono de la pestaña y el logo del encabezado se llaman ahora `solar-servizi-favicon.png` y `solar-servizi-logo.png`. El ícono pasa de 4 MB a 64 KB y el logo de 658 KB a 56 KB, sin cambio visible. Se borraron las siete imágenes con el nombre anterior, incluidas cuatro que el sitio no usaba.
- **Dirección y repositorio nuevos.** El sitio se publica en [solarservizi.vercel.app](https://solarservizi.vercel.app) y la dirección anterior redirige a la nueva. El repositorio pasa a [Cris223511/solarservizi](https://github.com/Cris223511/solarservizi), y los enlaces al nombre anterior también redirigen.
- **Sin cambios** en la cuenta de Instagram, el correo, la PEC ni la ficha de Google Maps, que siguen con el nombre anterior porque son cuentas de la empresa.
- **README y capturas** actualizados con el nombre nuevo.

## 1.0.3 (2026-12-15)

- **Servicios con su texto correcto.** Las descripciones de Carpintería y Mantenimiento estaban intercambiadas en los cuatro idiomas. Carpintería mostraba la limpieza e inspección de los paneles y Mantenimiento la instalación de grifería en madera, PVC y aluminio. Ahora cada tarjeta tiene su propia descripción, con las mismas palabras de antes.
- **Captura de Servicios del README** tomada de nuevo con los textos corregidos.

## 1.0.2 (2026-12-15)

- **Íconos de vuelta.** El kit de Font Awesome que cargaba el sitio dejó de existir y respondía con un error 403, por lo que no se veían los íconos de los servicios, de la visión y la misión, del aviso de cookies ni del botón para volver arriba. Las cuatro páginas cargan ahora Font Awesome 6.7.2 desde el CDN gratuito de cdnjs, con verificación de integridad, y los diez íconos se muestran en todos los idiomas.
- **Repositorio propio.** El proyecto pasa a [Cris223511/serviziosolari](https://github.com/Cris223511/serviziosolari), conectado a Vercel para que cada cambio en `main` se publique solo.
- **Capturas del README** tomadas de nuevo con los íconos visibles, más una de la sección Servicios.

## 1.0.1 (2026-12-15)

- **Publicación en Vercel.** El sitio queda publicado en [serviziosolari.vercel.app](https://serviziosolari.vercel.app), con cabeceras de seguridad y una caché de siete días para las imágenes definidas en `vercel.json`.
- **Documentación del repositorio.** README en español y en inglés con capturas del sitio en escritorio y en celular, y este historial de cambios.
- **Archivos auxiliares.** `.gitignore` para el enlace local de Vercel y la basura del sistema, y `.vercelignore` para que la documentación no se publique junto al sitio.
- **Sin cambios en el sitio.** Las páginas, los estilos, los scripts y las imágenes son los mismos de la versión 1.0.0.

## 1.0.0 (2023-04-13)

Primera versión publicada.

- **Secciones.** Inicio con fotografía de un parque solar, Nosotros con la visión y la misión, Servicios con instalación, construcción, movilidad, carpintería y mantenimiento, una franja sobre el futuro de la energía solar, Galería y Contacto.
- **Cuatro idiomas.** Italiano como página principal y versiones en español, inglés y francés, con un selector de banderas en la barra superior y otro junto al logo en celulares.
- **Galería por páginas.** Las fotografías de las obras se muestran de cuatro en cuatro con los botones Ver más y Ver menos, y cada una se amplía en un visor con GLightbox.
- **Contacto.** Mapa de Google con la oficina de Asti, dirección, correo, correo certificado (PEC) y teléfono, además de enlaces a Instagram, Facebook y WhatsApp.
- **Diseño adaptable.** Menú lateral en pantallas pequeñas, encabezado fijo, pantalla de carga con el logo y botón para volver arriba.
- **Aviso de cookies** que recuerda la respuesta del visitante en el navegador.
- **Imágenes actualizadas** de la galería y de la empresa antes de la entrega.
