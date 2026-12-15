<p align="center">
  <img src="assets/logo/logo.png" alt="logo de Solar Servizi" width="120">
</p>

<h1 align="center">Solar Servizi</h1>

<p align="center">
  <b>Sitio web informativo de Solar Servizi SRLS, empresa italiana de instalación de paneles solares con sede en Asti.</b><br>
  Presenta a la empresa, sus servicios, una galería de obras y los datos de contacto en cuatro idiomas. Antes se llamaba Servizi Solari SRLS.
</p>

<p align="center">
  <a href="README.md">Español</a> · <a href="README.en.md">English</a>
</p>

<p align="center">
  <a href="https://github.com/Cris223511/solarservizi/releases/latest"><img src="https://img.shields.io/github/v/release/Cris223511/solarservizi?label=versi%C3%B3n&color=0b6fc2" alt="última versión"></a>
  <img src="https://img.shields.io/badge/HTML-CSS-0b6fc2" alt="html y css">
  <img src="https://img.shields.io/badge/Bootstrap-5.0-0b6fc2" alt="bootstrap 5.0">
  <img src="https://img.shields.io/badge/idiomas-IT%20%C2%B7%20ES%20%C2%B7%20EN%20%C2%B7%20FR-0b6fc2" alt="cuatro idiomas">
  <img src="https://img.shields.io/badge/despliegue-Vercel-black" alt="desplegado en vercel">
</p>

---

## Sitio en vivo

El sitio está publicado en Vercel y se abre en italiano, el idioma de la empresa.

**[solarservizi.vercel.app](https://solarservizi.vercel.app)**

Las otras versiones están en [español](https://solarservizi.vercel.app/es/index.html), [inglés](https://solarservizi.vercel.app/en/index.html) y [francés](https://solarservizi.vercel.app/fr/index.html). Los cambios de cada versión están en el [historial de cambios](CHANGELOG.md).

<p align="center">
  <img src="assets/screenshots/inicio.png" alt="portada del sitio en italiano" width="49%">
  <img src="assets/screenshots/nosotros.png" alt="sección Nosotros con la visión y la misión" width="49%">
</p>
<p align="center">
  <img src="assets/screenshots/servicios.png" alt="sección Servicios" width="49%">
  <img src="assets/screenshots/galeria.png" alt="galería de obras" width="49%">
</p>
<p align="center">
  <img src="assets/screenshots/contacto.png" alt="sección de contacto con el mapa de Google" width="49%">
  <img src="assets/screenshots/movil-inicio.png" alt="portada en un celular" width="24%">
  <img src="assets/screenshots/movil-galeria.png" alt="galería en un celular" width="24%">
</p>

## Qué contiene

Es una página de una sola vista, sin formularios ni servidor propio. Cada sección tiene su enlace en el menú superior.

| Sección | Contenido |
| ------- | --------- |
| Inicio | Fotografía de un parque solar, el lema de la empresa y un botón que lleva al contacto. |
| Nosotros | Presentación de la empresa, su visión y su misión. |
| Servicios | Instalación, construcción, movilidad, carpintería y mantenimiento, cada uno con su descripción. |
| Un futuro brillante | Franja con una frase sobre la energía solar y un enlace al contacto. |
| Galería | Trece fotografías de obras, mostradas de cuatro en cuatro con los botones Ver más y Ver menos. Cada foto se amplía en un visor a pantalla completa. |
| Contacto | Mapa de Google con la ubicación en Asti, dirección, correo, correo certificado (PEC) y teléfono. |

La sección de testimonios está escrita en el HTML, pero comentada, por lo que no se muestra.

## Características

- **Cuatro idiomas.** Italiano en la raíz y español, inglés y francés en sus propias carpetas. El selector con banderas está en la barra superior y, en celulares, junto al logo.
- **Diseño adaptable.** En pantallas pequeñas el menú se convierte en un panel lateral que se abre con el botón de tres líneas.
- **Pantalla de carga** con el logo mientras se descargan las imágenes.
- **Encabezado fijo** con el teléfono, Instagram y Facebook de la empresa, y botón para volver arriba.
- **Visor de fotos** con GLightbox para recorrer la galería ampliada.
- **Aviso de cookies** que aparece a los cuatro segundos y recuerda la respuesta en el navegador.
- **Menú contextual desactivado** con clic derecho, para dificultar la descarga directa de las fotografías.

## Tecnologías

| Componente | Herramienta | Para qué se usa |
| ---------- | ----------- | --------------- |
| Estructura y estilos | HTML y CSS propios | Las cuatro páginas y el diseño en `css/main.css` y `css/style.css` |
| Maquetación | [Bootstrap 5.0](https://getbootstrap.com/docs/5.0/) | Rejilla, utilidades y comportamiento del menú |
| Interacción | JavaScript sin dependencias | Selector de idioma, pantalla de carga, panel lateral, cookies y galería en `js/main.js` |
| Visor de fotos | [GLightbox](https://biati-digital.github.io/glightbox/) | Ampliar las fotos de la galería, incluido en `vendor/` |
| Carrusel | [Swiper 9](https://swiperjs.com/) | Preparado para la sección de testimonios |
| Íconos | [Ionicons 5](https://ionic.io/ionicons), Bootstrap Icons y [Font Awesome 6](https://fontawesome.com/) desde el CDN gratuito | Íconos de contacto, redes, servicios, cookies y menú |
| Mapa | Google Maps (insertado) | Ubicación de la oficina en Asti |
| Despliegue | [Vercel](https://vercel.com/) | Sitio estático, sin paso de build |

## Ejecutar en local

No hay dependencias que instalar ni paso de compilación. Basta con abrir `index.html` en el navegador, aunque se recomienda un servidor local para que las rutas y el aviso de cookies se comporten igual que en producción.

Con la extensión Live Server de Visual Studio Code, el proyecto ya trae el puerto configurado en `.vscode/settings.json`. Otra opción es usar Node.js.

```
npx serve .
```

## Publicar cambios

El proyecto de Vercel se llama `solarservizi` y está conectado a este repositorio. Cada *push* a `main` se publica solo en producción y cada rama o *pull request* recibe una vista previa con su propia dirección.

También se puede publicar a mano desde la carpeta del repositorio con la CLI de Vercel.

| Comando | Qué hace |
| ------- | -------- |
| `vercel deploy` | Publica una vista previa con una dirección temporal. |
| `vercel deploy --prod` | Publica en producción, en solarservizi.vercel.app. La dirección anterior, serviziosolari.vercel.app, redirige a la nueva. |

El archivo `.vercelignore` deja fuera del sitio publicado este README, el historial de cambios y la carpeta `assets`, que solo sirven para el repositorio. `vercel.json` añade cabeceras de seguridad y una caché de siete días para las imágenes.

## Estructura

```
index.html        versión en italiano, la página principal
es/  en/  fr/     versiones en español, inglés y francés
css/              estilos propios del sitio
js/main.js        idioma, pantalla de carga, menú lateral, cookies y galería
img/              logos, banderas y fotografías de las obras
vendor/glightbox  visor de fotos
assets/           logo y capturas de este README, no se publican
vercel.json       cabeceras del sitio en Vercel
```

## Créditos

Sitio desarrollado por [Cris223511](https://github.com/Cris223511) para Solar Servizi SRLS. Los textos, el logotipo y las fotografías pertenecen a la empresa y no se distribuyen con licencia abierta.
