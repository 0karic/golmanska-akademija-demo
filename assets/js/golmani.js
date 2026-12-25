const golmani = [
    {
        ime: "Milan",
        prezime: "Borjan",
        klub: "Al Riyadh",
        tekst: `Tokom svoje karijere, Milan Borjan branio je boje brojnih klubova širom Evrope, među kojima su Rad, Sivasspor, Vaslui, Ludogorec, Radnički Niš, Korona Kjelce i Slovan Bratislava. Ipak, najveći trag ostavio je u Crvenoj zvezdi, u kojoj je od 2017. do 2023. godine bio jedan od najvažnijih igrača i kapiten ekipe. Sa crveno-belima osvojio je šest titula prvaka Srbije i tri Kupa Srbije, a posebno se istakao nastupima u evropskim takmičenjima. Kao reprezentativac Kanade, nastupio je i na Svetskom prvenstvu 2022. godine u Kataru. Danas svoje iskustvo nastavlja da gradi u Saudijskoj Arabiji, gde nastupa za Al-Riyadh. Njegova karijera predstavlja put kroz različite fudbalske sredine, velika takmičenja i brojne izazove.`,
        dostignuca: [
            "6x prvak Srbije",
            "3x osvajac Kupa Srbije",
            "Svetsko prvenstvo 2022 - reprezentacija Kanade"
        ],
        slika: "golman_borjan.webp"
    },
    {
        ime: "Zoran",
        prezime: "Popović",
        klub: "Železničar Pančevo",
        tekst: `Tokom svoje karijere, Zoran Popović prošao je kroz nekoliko različitih fudbalskih sredina, braneći boje klubova kao što su Čukarički, Voždovac, Vojvodina, Napredak Kruševac i norveški Bodø/Glimt. Najduži period karijere proveo je u Crvenoj zvezdi, kojoj se pridružio 2018. godine i sa kojom je osvojio pet titula prvaka Srbije i tri nacionalna kupa. Iako je često bio deo konkurencije za mesto među stativama, Popović je svojim radom, profesionalizmom i posvećenošću ostao važan deo ekipe tokom godina provedenih na Marakani. Iskustvo je sticao i nastupima u evropskim takmičenjima, uključujući Ligu šampiona. Od 2024. godine nastupa za Železničar iz Pančeva, gde je nastavio da potvrđuje svoj kvalitet. Nakon odlične sezone i doprinosa istorijskom plasmanu kluba u evropska takmičenja, produžio je ugovor do leta 2027. godine.`,
        dostignuca: [
            "5x prvak Srbije",
            "3x osvajac Kupa Srbije",
            "Član idealnog tima Superlige Srbije za sezonu 2016/17"
        ],
        slika: "golman_zoran.webp"
    },
    {
        ime: "Veljko",
        prezime: "Ilić",
        klub: "Widzev Lodz",
        tekst: `Veljko Ilić je golman koji je svojim razvojem i partijama u domaćem fudbalu skrenuo pažnju na sebe i napravio značajan korak ka međunarodnoj karijeri. Svoje prve fudbalske korake napravio je u Radničkom iz Obrenovca, nakon čega je nastupao za Obrenovac 1905 i prošao omladinsku školu Crvene zvezde. Seniorsko iskustvo počeo je da stiče u IMT-u, a najveći razvojni iskorak ostvario je u TSC-u iz Bačke Topole. U dresu TSC-a postao je standardni čuvar mreže, upisao više od 100 prvenstvenih nastupa i branio u evropskim takmičenjima. Njegove dobre partije donele su mu i pozive u mladu reprezentaciju Srbije, za koju je zabeležio devet nastupa. U septembru 2025. godine napravio je novi korak u karijeri prelaskom u poljski Widzew Łódź, gde nastavlja da gradi svoje ime na međunarodnoj sceni. Kruna dosadašnjeg reprezentativnog puta bio je debi za A reprezentaciju Srbije u junu 2026. godine, na prijateljskoj utakmici protiv Meksika.`,
        dostignuca: [
            "104 prvenstvena nastupa za TSC",
            "Debi za A reprezentaciju Srbije 2026. godine",
            "Učesnik evropskih takmičenja sa TSC-om"
        ],
        slika: "golman_veljko.webp"
    },
    {
        ime: "Ema",
        prezime: "Aleksić",
        klub: "Kolding IF",
        tekst: `Svoj fudbalski put Ema Aleksić započela je u Srbiji, gde je kroz nastupe za Crvenu zvezdu i ŽFK Slogu iz Zemuna gradila temelje svoje karijere. Njen dalji razvoj odveo ju je u redove SFK 2000 Sarajeva, jednog od najuspešnijih ženskih fudbalskih klubova u regionu, gde je stekla značajno međunarodno iskustvo i imala priliku da nastupa u kvalifikacijama za Ligu šampiona. Dobre partije donele su joj mesto u reprezentaciji Srbije, za koju je debitovala 2024. godine. Nakon osvajanja domaćeg prvenstva u Bosni i Hercegovini, karijeru je nastavila u danskom HB Køgeu, sa kojim je osvojila prvenstvo i Kup Danske. Tokom boravka u Danskoj nastupala je i u evropskim takmičenjima. Od leta 2026. godine članica je danskog Kolding IF-a, gde nastavlja da razvija svoju karijeru i stiče novo iskustvo na međunarodnoj sceni.`,
        dostignuca: [
            "Nastupi za A reprezentaciju Srbije",
            "Šampionka Bosne i Hercegovine sa SFK 2000 Sarajevo",
            "Šampionka Danske sa HB Køgeom"
        ],
        slika: "golman_ema.webp"
    }
];

const gkList = document.querySelector("#gk-list");

if(gkList) {
    gkList.innerHTML = golmani.map((g, i) => {
        const parni = i % 2 === 1;
        const aosTekst = parni ? "fade-left" : "fade-right";
        const aosSlika = parni ? "fade-right" : "fade-left";

        return `
            <section class="gk-row">
                <div class="gk-content" data-aos="${aosTekst}">
                    <span class="gk-club">${g.klub}</span>
                    <h2><span>${g.ime}</span> ${g.prezime}</h2>
                    <p>${g.tekst}</p>
                    <h3>Dostignuća</h3>
                    <ul class="gk-list">
                        ${g.dostignuca.map(d => `<li>${d}</li>`).join("")}
                    </ul>
                </div>
                <div class="gk-image" data-aos="${aosSlika}">
                    <img src="assets/img/${g.slika}" alt="${g.ime} ${g.prezime}" loading="lazy"> 
                </div>
            </section>
        `
    }).join("")

    if (typeof AOS !== "undefined") {
        AOS.init({
            duration: 700,
            easing: "ease-out",
            once: true,
            offset: 80
        });
    }
}