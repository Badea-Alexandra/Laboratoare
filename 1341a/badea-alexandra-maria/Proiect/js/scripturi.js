const linkStil = document.getElementById("stil-activ");
const butonTema = document.getElementById("btn-tema");

const sectiuneMain = document.getElementById("main");
const culoareFundalAlternativa = "#FEF9E7";

function schimbaFundalMain() {
    if (!sectiuneMain) return;

    if (sectiuneMain.style.backgroundColor === "") {
        sectiuneMain.style.backgroundColor = culoareFundalAlternativa;
    } else {
        sectiuneMain.style.backgroundColor = "";
    }
}


function actualizeazaTextButon(fisierStil) {
    if (!butonTema) return;
    if (fisierStil === "css/stil2.css") {
        butonTema.textContent = "Schimbă tema (Verde)";
    } else {
        butonTema.textContent = "Schimbă tema (Albastru)";
    }
}

// aplica tema salvata cand se incarcă pagina
const temaSalvata = localStorage.getItem("tema");
if (temaSalvata && linkStil) {
    linkStil.setAttribute("href", temaSalvata);
    actualizeazaTextButon(temaSalvata);
}

function schimbaTema() {
    if (!linkStil) return;
    const stilCurent = linkStil.getAttribute("href");
    const stilNou = (stilCurent === "css/stil1.css") ? "css/stil2.css" : "css/stil1.css";

    linkStil.setAttribute("href", stilNou);
    localStorage.setItem("tema", stilNou);
    actualizeazaTextButon(stilNou);
} 

const fotografiiProprii = document.querySelectorAll(".foto-proprie");

for (let i = 0; i < fotografiiProprii.length; i++) {
    fotografiiProprii[i].addEventListener("mouseover", function () {
        this.style.filter = "grayscale(100%)";
    });

    fotografiiProprii[i].addEventListener("mouseout", function () {
        this.style.filter = "none";
    });
}

const tabelAnimale = document.querySelector("table");
let paragrafeAdaugate = false;

if (tabelAnimale && window.location.pathname.includes("pagina2.html")) {
    tabelAnimale.addEventListener("click", function () {
        if (paragrafeAdaugate) return;

        const pInainte = document.createElement("p");
        pInainte.textContent = "Paragraf adăugat cu JS înaintea tabelului - Badea Alexandra";
        tabelAnimale.before(pInainte);

        const pDupa = document.createElement("p");
        pDupa.textContent = "Paragraf adăugat cu JS după tabel - Badea Alexandra";
        tabelAnimale.after(pDupa);

        paragrafeAdaugate = true;
    });
}
