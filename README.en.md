<p align="center">
  <img src="assets/logo/logo.png" alt="Solar Servizi logo" width="120">
</p>

<h1 align="center">Solar Servizi</h1>

<p align="center">
  <b>Informational website for Solar Servizi SRLS, an Italian solar panel installation company based in Asti.</b><br>
  It presents the company, its services, a gallery of its work and its contact details in four languages. It was previously named Servizi Solari SRLS.
</p>

<p align="center">
  <a href="README.md">Español</a> · <a href="README.en.md">English</a>
</p>

<p align="center">
  <a href="https://github.com/Cris223511/solarservizi/releases/latest"><img src="https://img.shields.io/github/v/release/Cris223511/solarservizi?label=version&color=0b6fc2" alt="latest version"></a>
  <img src="https://img.shields.io/badge/HTML-CSS-0b6fc2" alt="html and css">
  <img src="https://img.shields.io/badge/Bootstrap-5.0-0b6fc2" alt="bootstrap 5.0">
  <img src="https://img.shields.io/badge/languages-IT%20%C2%B7%20ES%20%C2%B7%20EN%20%C2%B7%20FR-0b6fc2" alt="four languages">
  <img src="https://img.shields.io/badge/deploy-Vercel-black" alt="deployed on vercel">
</p>

---

## Live site

The site is published on Vercel and opens in Italian, the company's language.

**[solarservizi.vercel.app](https://solarservizi.vercel.app)**

The other versions are available in [Spanish](https://solarservizi.vercel.app/es/index.html), [English](https://solarservizi.vercel.app/en/index.html) and [French](https://solarservizi.vercel.app/fr/index.html). The changes in each version are listed in the [changelog](CHANGELOG.md), written in Spanish.

<p align="center">
  <img src="assets/screenshots/inicio.png" alt="home page in Italian" width="49%">
  <img src="assets/screenshots/nosotros.png" alt="About section with the vision and the mission" width="49%">
</p>
<p align="center">
  <img src="assets/screenshots/servicios.png" alt="Services section" width="49%">
  <img src="assets/screenshots/galeria.png" alt="project gallery" width="49%">
</p>
<p align="center">
  <img src="assets/screenshots/contacto.png" alt="contact section with the Google map" width="49%">
  <img src="assets/screenshots/movil-inicio.png" alt="home page on a phone" width="24%">
  <img src="assets/screenshots/movil-galeria.png" alt="gallery on a phone" width="24%">
</p>

## Contents

It is a single page with no forms and no backend. Each section has its own link in the top menu.

| Section | Content |
| ------- | ------- |
| Home | A photo of a solar park, the company's slogan and a button that leads to the contact section. |
| About | Introduction to the company, its vision and its mission. |
| Services | Installation, construction, mobility, carpentry and maintenance, each with a description. |
| A bright future | A banner with a quote about solar energy and a link to the contact section. |
| Gallery | Thirteen photos of completed work, shown four at a time with the See more and See less buttons. Each photo opens in a full screen viewer. |
| Contact | Google map with the location in Asti, address, email, certified email (PEC) and phone number. |

The testimonials section exists in the HTML but is commented out, so it is not displayed.

## Features

- **Four languages.** Italian at the root, and Spanish, English and French in their own folders. The flag selector sits in the top bar and, on phones, next to the logo.
- **Responsive layout.** On small screens the menu turns into a side panel opened with the hamburger button.
- **Loading screen** with the logo while the images download.
- **Sticky header** with the company's phone number, Instagram and Facebook, plus a back to top button.
- **Photo viewer** built with GLightbox to browse the enlarged gallery.
- **Cookie notice** that appears after four seconds and remembers the answer in the browser.
- **Right click menu disabled** to discourage direct downloads of the photos.

## Technologies

| Component | Tool | Purpose |
| --------- | ---- | ------- |
| Structure and styles | Plain HTML and CSS | The four pages and the design in `css/main.css` and `css/style.css` |
| Layout | [Bootstrap 5.0](https://getbootstrap.com/docs/5.0/) | Grid, utilities and menu behavior |
| Interaction | Dependency free JavaScript | Language selector, loading screen, side panel, cookies and gallery in `js/main.js` |
| Photo viewer | [GLightbox](https://biati-digital.github.io/glightbox/) | Enlarging the gallery photos, bundled in `vendor/` |
| Carousel | [Swiper 9](https://swiperjs.com/) | Ready for the testimonials section |
| Icons | [Ionicons 5](https://ionic.io/ionicons), Bootstrap Icons and [Font Awesome 6](https://fontawesome.com/) from the free CDN | Contact, social, service, cookie and menu icons |
| Map | Google Maps (embedded) | Office location in Asti |
| Hosting | [Vercel](https://vercel.com/) | Static site with no build step |

## Running locally

There are no dependencies to install and no build step. Opening `index.html` in a browser is enough, although a local server is recommended so that paths and the cookie notice behave as they do in production.

With the Live Server extension for Visual Studio Code, the port is already set in `.vscode/settings.json`. Node.js works as well.

```
npx serve .
```

## Publishing changes

The Vercel project is named `solarservizi` and is connected to this repository. Every push to `main` goes to production automatically, and every branch or pull request gets a preview with its own address.

It can also be published by hand from the repository folder with the Vercel CLI.

| Command | What it does |
| ------- | ------------ |
| `vercel deploy` | Publishes a preview with a temporary address. |
| `vercel deploy --prod` | Publishes to production at solarservizi.vercel.app. The previous address, serviziosolari.vercel.app, redirects to the new one. |

The `.vercelignore` file keeps this README, the changelog and the `assets` folder out of the published site, since they are only meant for the repository. `vercel.json` adds security headers and a seven day cache for the images.

## Structure

```
index.html        Italian version, the main page
es/  en/  fr/     Spanish, English and French versions
css/              the site's own styles
js/main.js        language, loading screen, side menu, cookies and gallery
img/              logos, flags and photos of the work
vendor/glightbox  photo viewer
assets/           logo and screenshots for this README, not published
vercel.json       site headers on Vercel
```

## Credits

Website built by [Cris223511](https://github.com/Cris223511) for Solar Servizi SRLS. The texts, the logo and the photos belong to the company and are not released under an open license.
