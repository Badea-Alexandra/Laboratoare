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

// ===== PARTEA D: Autentificare (pagina3.html) =====
const sectiuneAutentificare = document.getElementById("sectiune-autentificare");
const sectiuneGestiune = document.getElementById("sectiune-gestiune");
const formAuth = document.getElementById("form-auth");
const inputUtilizator = document.getElementById("utilizator");
const inputParola = document.getElementById("parola");
const btnInregistrare = document.getElementById("btn-inregistrare");
const btnDeconectare = document.getElementById("btn-deconectare");
const mesajAuth = document.getElementById("mesaj-auth");
const numeUtilizatorActiv = document.getElementById("nume-utilizator-activ");

const CHEIE_UTILIZATORI = "utilizatori_trasee";

function citesteUtilizatori() {
    const text = localStorage.getItem(CHEIE_UTILIZATORI);
    if (text) {
        return JSON.parse(text);
    }
    return [];
}

function afiseazaMesajAuth(text, esteSucces) {
    mesajAuth.textContent = text;
    if (esteSucces) {
        mesajAuth.style.color = "green";
    } else {
        mesajAuth.style.color = "red";
    }
}

if (formAuth && sectiuneAutentificare && sectiuneGestiune) {
    btnInregistrare.addEventListener("click", function () {
        const user = inputUtilizator.value.trim();
        const parola = inputParola.value;

        if (user === "" || parola.trim() === "") {
            afiseazaMesajAuth("Completează atât utilizatorul, cât și parola!", false);
            return;
        }

        const utilizatori = citesteUtilizatori();
        for (let i = 0; i < utilizatori.length; i++) {
            if (utilizatori[i].utilizator === user) {
                afiseazaMesajAuth("Acest utilizator există deja!", false);
                return;
            }
        }

        utilizatori.push({ utilizator: user, parola: parola });
        localStorage.setItem(CHEIE_UTILIZATORI, JSON.stringify(utilizatori));
        afiseazaMesajAuth("Cont creat cu succes! Acum apasă Autentificare.", true);
    });

    formAuth.addEventListener("submit", function (event) {
        event.preventDefault();

        const user = inputUtilizator.value.trim();
        const parola = inputParola.value;

        if (user === "" || parola.trim() === "") {
            afiseazaMesajAuth("Completează atât utilizatorul, cât și parola!", false);
            return;
        }

        const utilizatori = citesteUtilizatori();
        let gasit = false;

        for (let i = 0; i < utilizatori.length; i++) {
            if (utilizatori[i].utilizator === user && utilizatori[i].parola === parola) {
                gasit = true;
                break;
            }
        }

        if (!gasit) {
            afiseazaMesajAuth("Utilizator sau parolă greșită!", false);
            return;
        }

        mesajAuth.textContent = "";
        inputParola.value = "";
        numeUtilizatorActiv.textContent = user;
        sectiuneAutentificare.style.display = "none";
        sectiuneGestiune.style.display = "block";
    });

    btnDeconectare.addEventListener("click", function () {
        sectiuneGestiune.style.display = "none";
        sectiuneAutentificare.style.display = "block";
        inputUtilizator.value = "";
        inputParola.value = "";
        numeUtilizatorActiv.textContent = "";
        mesajAuth.textContent = "";
    });
}
