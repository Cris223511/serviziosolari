/*--------------------------------------------------------------
# Preloader
--------------------------------------------------------------*/

let imagen = document.querySelector('.preloader .imagen');
let preloader = document.querySelector(".preloader");

document.body.style.overflow = "hidden";

imagen.classList.add('aparecer');
window.addEventListener("load", () => {
  setTimeout(() => {
    preloader.classList.add("desaparecer");
    preloader.addEventListener("animationend", () => {
      preloader.style.display = "none";
      document.body.style.overflow = "auto";
    });
  }, 2000);
});

/*--------------------------------------------------------------
# Ir arriba
--------------------------------------------------------------*/

let backtotop = document.querySelector(".back-to-top");

if (backtotop) {
  const toggleBacktotop = () => {
    if (window.scrollY > 100) {
      backtotop.classList.add("active2");
    } else {
      backtotop.classList.remove("active2");
    }
  };
  window.addEventListener("load", toggleBacktotop);
  window.addEventListener("scroll", toggleBacktotop);
}

/*--------------------------------------------------------------
# Navegador lateral
--------------------------------------------------------------*/

var toggle = document.querySelector(".toggle");
var menu = document.getElementById("menu");
var sidebar = document.querySelector(".navegador_lateral");

toggle.addEventListener("click", function () {
  sidebar.classList.toggle("active3");
  if (sidebar.classList.contains("active3")) {
    document.body.style.overflow = "hidden";
  } else {
    setTimeout(function () {
      document.body.style.overflow = "auto";
    }, 300);
  }
});

menu.addEventListener("click", function () {
  toggle.click();
});

/*--------------------------------------------------------------
# Cookies
--------------------------------------------------------------*/

const cookies = document.querySelector(".cookies");
const cancelarCookies = document.querySelector(".btn1");
const aceptarCookies = document.querySelector(".btn2");

window.addEventListener("load", function () {
  if (
    localStorage.getItem("cookiesAccepted") == null ||
    localStorage.getItem("cookiesAccepted") == "false"
  ) {
    localStorage.setItem("cookiesAccepted", false);
    setTimeout(function () {
      cookies.classList.add("active");
    }, 4000);
  } else {
    cookies.style.display = "none";
  }
});

cancelarCookies.addEventListener("click", function () {
  cookies.style.display = "none";
});

aceptarCookies.addEventListener("click", function () {
  setCookie("miCookie", "miValor", 7);
  cookies.style.display = "none";
  localStorage.setItem("cookiesAccepted", true);
});

function setCookie(name, value, expirationDays) {
  const expirationMs = expirationDays * 24 * 60 * 60 * 1000;
  const expirationDate = new Date(Date.now() + expirationMs).toUTCString();
  const cookieValue = `${name}=${encodeURIComponent(
    value
  )}; expires=${expirationDate}; path=/`;

  document.cookie = cookieValue;
  localStorage.setItem(name, value);
}

/*--------------------------------------------------------------
# Testimonials (Swiper Library)
--------------------------------------------------------------*/

new Swiper(".testimonianze-slider", {
  speed: 600,
  loop: true,
  autoplay: {
    delay: 5000,
    disableOnInteraction: false,
  },
  slidesPerView: "auto",
  pagination: {
    el: ".swiper-pagination",
    type: "bullets",
    clickable: true,
  },
  breakpoints: {
    320: {
      slidesPerView: 1,
      spaceBetween: 20,
    },

    1200: {
      slidesPerView: 2,
      spaceBetween: 20,
    },
  },
});

/*--------------------------------------------------------------
# Galleria (GLightbox)
--------------------------------------------------------------*/

const galelryLightbox = GLightbox({
  selector: ".galleria-lightbox",
});

const galleryContainer = document.querySelector('.gallery-container');
const showMoreButton = document.querySelector('.boton_ver_mas');
const showLessButton = document.querySelector('.boton_ver_menos');

const IMAGES_PER_PAGE = 4;

let currentPage = 1;

const totalPages = Math.ceil(galleryContainer.children.length / IMAGES_PER_PAGE);

function showPage(page) {
  const startIndex = (page - 1) * IMAGES_PER_PAGE;
  const endIndex = startIndex + IMAGES_PER_PAGE;
  for (let i = startIndex; i < endIndex && i < galleryContainer.children.length; i++) {
    galleryContainer.children[i].classList.remove('d-none');
  }
}

function hidePage(page) {
  const startIndex = (page - 1) * IMAGES_PER_PAGE;
  const endIndex = startIndex + IMAGES_PER_PAGE;
  for (let i = startIndex; i < endIndex && i < galleryContainer.children.length; i++) {
    galleryContainer.children[i].classList.add('d-none');
  }
}

function updateButtons() {
  if (currentPage === 1) {
    showMoreButton.classList.remove('d-none');
    showLessButton.classList.add('d-none');
  } else if (currentPage === totalPages) {
    showMoreButton.classList.add('d-none');
    showLessButton.classList.remove('d-none');
  } else {
    showMoreButton.classList.remove('d-none');
    showLessButton.classList.remove('d-none');
  }
}

showPage(currentPage);
updateButtons();

showMoreButton.addEventListener('click', () => {
  currentPage++;
  showPage(currentPage);
  updateButtons();
  if (currentPage === totalPages) {
    showMoreButton.classList.add('d-none');
  }
});

showLessButton.addEventListener('click', () => {
  hidePage(currentPage);
  currentPage--;
  showPage(currentPage);
  updateButtons();
  if (currentPage === 1) {
    showLessButton.classList.add('d-none');
  }
  showMoreButton.classList.remove('d-none');
});
