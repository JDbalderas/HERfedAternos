
var puntMenu = document.querySelector("#puntenMenu");
var lightDark = document.querySelector("#theme");
var burgerMenu = document.querySelector("#burgerMenu");

puntMenu.addEventListener("click", openMenu);
lightDark.addEventListener("click", toggleTheme);

function openMenu() {
    var navLijst = document.querySelector("nav ul");
    navLijst.classList.toggle("menuOpen");
}

function openBurger() {
    console.log()
    var navLijst = document.querySelector("nav ul");
    navLijst.classList.toggle("closeMenu");
}

function toggleTheme() {
    var body = document.querySelector("body");
    body.classList.toggle("darkmode");
}

