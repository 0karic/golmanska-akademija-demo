// back to top dugme
const backToTopBtn = document.getElementById('backToTop');

if(backToTopBtn) {
    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;

        if (scrollTop > 700) {
            backToTopBtn.classList.add('is-visible');
        } else {
            backToTopBtn.classList.remove('is-visible');
        }
    }, { passive: true });

    backToTopBtn.addEventListener('click', () => {
        
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}


// validacija forme - kontakt stranica
const btnPosalji = document.getElementById("dugme");

if (btnPosalji) {
    btnPosalji.addEventListener("click", provera);
}

function provera() {
    let objIme, objEmail, objTema, objPoruka;
    let greska = 0;

    objIme = document.querySelector("#name");
    objEmail = document.querySelector("#email");
    objTema = document.querySelector("#subject");
    objPoruka = document.querySelector("#message");

    let reImePrezime = /^[\p{L}]+(?:[\s'’-][\p{L}]+)+$/u;

    if (!reImePrezime.test(objIme.value.trim())) {
        objIme.nextElementSibling.classList.add("show");
        objIme.classList.add("red-border");
        greska++;
    }
    else {
        objIme.nextElementSibling.classList.remove("show");
        objIme.classList.remove("red-border");
    }

    let reEmail = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/;

    if (!reEmail.test(objEmail.value.trim())) {
        objEmail.nextElementSibling.classList.add("show");
        objEmail.classList.add("red-border");
        greska++;
    }
    else {
        objEmail.nextElementSibling.classList.remove("show");
        objEmail.classList.remove("red-border");
    }

    if (objTema.value == "0") {
        objTema.parentElement.nextElementSibling.classList.add("show");
        objTema.classList.add("red-border");
        greska++;
    }
    else {
        objTema.parentElement.nextElementSibling.classList.remove("show");
        objTema.classList.remove("red-border");
    }

    if (objPoruka.value.trim().length < 30) {
        objPoruka.nextElementSibling.nextElementSibling.classList.add("show");
        objPoruka.classList.add("red-border");
        greska++;
    }
    else {
        objPoruka.nextElementSibling.nextElementSibling.classList.remove("show");
        objPoruka.classList.remove("red-border");
    }

    let uspesno = document.querySelector("#success");
    if (greska == 0) {
        uspesno.classList.add("show");
        document.querySelector("#contactForm").reset();
        document.querySelector("#charNumber").innerHTML = "300 karaktera preostalo";
    }
    else {
        uspesno.classList.remove("show");
    }
}

const polje = document.querySelector("#message");

if (polje) {
    polje.addEventListener("keyup", function () {
        let vrednostPolja = polje.value;
        let brojKaraktera = vrednostPolja.length;
        const maxKaraktera = 300;

        if (brojKaraktera <= maxKaraktera) {
            let ostatak = maxKaraktera - brojKaraktera;
            document.querySelector("#charNumber").innerHTML = `${ostatak} karaktera preostalo`;
        }
        else {
            polje.value = vrednostPolja.substring(0, maxKaraktera);
        }
    })
}

const padajucaLista = document.querySelector("#padajucaLista");

if (padajucaLista) {
    const nizTema = new Array("Individualni treninzi", "Januarski kamp u Tivtu", "Poslovna saradnja", "Ostalo");
    const nizValueTema = new Array("treninzi", "kamp", "saradnja", "ostalo");

    let tagSelect = document.createElement("select");
    tagSelect.setAttribute("id", "subject");
    tagSelect.setAttribute("name", "subject");

    let tagOptionPrvi = document.createElement("option");
    tagOptionPrvi.setAttribute("value", "0");
    tagOptionPrvi.setAttribute("disabled", "disabled");
    tagOptionPrvi.setAttribute("selected", "selected");
    let sadrzajPrvogOptionTaga = document.createTextNode("Izaberite opciju...");

    tagOptionPrvi.appendChild(sadrzajPrvogOptionTaga);
    tagSelect.appendChild(tagOptionPrvi);

    for (let i = 0; i < nizTema.length; i++) {
        let tagOptionOstali = document.createElement("option");
        tagOptionOstali.setAttribute("value", nizValueTema[i]);
        let sadrzajOstalihOptionTagova = document.createTextNode(nizTema[i]);

        tagOptionOstali.appendChild(sadrzajOstalihOptionTagova);
        tagSelect.appendChild(tagOptionOstali);
    }

    padajucaLista.appendChild(tagSelect);

}

// kartice trenera
const treneri = [
    {
        ime: "Bojan",
        prezime: "Jorgačević",
        uloga: "Osnivač i glavni trener",
        slika: "trenerjorga.webp"
    },
    {
        ime: "Bojan",
        prezime: "Petrović",
        uloga: "Glavni trener i koordinator",
        slika: "bojan_petrovic_2.webp"
    },
    {
        ime: "Aleksandar",
        prezime: "Petković",
        uloga: "Trener",
        slika: "aleksandar_petkovic_2.webp"
    },
    {
        ime: "Miloš",
        prezime: "Gašić",
        uloga: "Trener",
        slika: "trenermilos.webp"
    },
    {
        ime: "Miroslav",
        prezime: "Novičević",
        uloga: "Trener",
        slika: "miroslav2.webp"
    },
    {
        ime: "Mihailo",
        prezime: "Janković",
        uloga: "Trener",
        slika: "noprofilepic.webp"
    }
    // {
    //     ime: "Ime",
    //     prezime: "Prezime",
    //     uloga: "Trener",
    //     slika: "nemaslike.jpg"
    // }
];

const teamGrid = document.querySelector("#team-grid");

if (teamGrid) {
    teamGrid.innerHTML = treneri.map(t => `
        <article class="team-card">
            <img src="assets/img/${t.slika}" alt="${t.ime} ${t.prezime}" loading="lazy">
            <div class="team-info">
                <span class="team-role">${t.uloga}</span>
                <h3><span>${t.ime}</span>${t.prezime}</h3>
                <div class="team-line"></div>
            </div>
        </article>
        `).join("");
}

// hamburger meni
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

if (menuToggle) {
    menuToggle.addEventListener("click", () => {
        const isOpen = navMenu.classList.toggle("active");
        const icon = menuToggle.querySelector("svg");

        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Zatvori navigaciju" : "Otvori navigaciju"
        );

        icon.innerHTML = isOpen
            ? '<line x1="5" y1="5" x2="19" y2="19"></line><line x1="19" y1="5" x2="5" y2="19"></line>'
            : '<line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="18" x2="21" y2="18"></line>';
    });
}


// aos
AOS.init({
    duration: 800,
    once: true
});