const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
const links = navLinks.querySelectorAll("a");


menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
    if (navLinks.classList.contains("active")) {
        menuBtn.innerHTML = "✖";
        menuBtn.setAttribute("aria-expanded", "true");
    } else {
        menuBtn.innerHTML = "☰";
        menuBtn.setAttribute("aria-expanded", "false");
    }
});

links.forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuBtn.innerHTML = "☰";
        menuBtn.setAttribute("aria-expanded", "false");
    })
});

const splide = new Splide('#platos-slider', {
    type      : 'loop',
    drag      : 'free',
    focus     : 'center',
    perPage   : 3,
    gap       : '1rem',
    autoScroll: {
        speed: 1,
    },
    breakpoints: {
        668: {
            perPage: 1,
            padding : '2rem', // en móvil muestra 1 solo
        }
    }
});

splide.mount(window.splide.Extensions); // así se cargan las extensiones con CDN