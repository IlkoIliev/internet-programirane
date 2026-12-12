// Галерията на 12 „А“ – данни и изграждане на страницата

const snimki = [
    { id: 1, zaglavie: "Изгрев на Мусала", kategoriya: "priroda", fail: "musala.svg", avtor: "Мария" },
    { id: 2, zaglavie: "Коледен концерт", kategoriya: "uchilishte", fail: "koncert.svg", avtor: "Иван" },
    { id: 3, zaglavie: "Финал по волейбол", kategoriya: "sport", fail: "voleybol.svg", avtor: "Петър" },
    { id: 4, zaglavie: "Есенен поход", kategoriya: "priroda", fail: "pohod.svg", avtor: "Ана" },
    { id: 5, zaglavie: "Ден на отворените врати", kategoriya: "uchilishte", fail: "otvoreni-vrati.svg", avtor: "Георги" },
    { id: 6, zaglavie: "Есенен крос", kategoriya: "sport", fail: "kros.svg", avtor: "Елена" }
];

const galeriya = document.getElementsByClassName("galeriya");
const broy = document.querySelector("#broy");
const golyama = document.querySelector("#golyama");
const nadpis = document.querySelector("#nadpis");
const forma = document.querySelector("#nova-snimka");

let tekushta = "vsichki";

// Изгражда картите за избраната категория
function pokazhi(kategoriya) {
    tekushta = kategoriya;
    const izbrani = snimki.filter(s => kategoriya === "vsichki" || s.kategoriya === kategoriya);

    for (const s of izbrani) {
        const karta = document.createElement("button");
        karta.type = "button";
        karta.className = "karta";
        karta.dataset.snimkaId = s.id;

        const img = document.createElement("img");
        img.src = "images/" + s.fail;
        img.alt = "";
        img.width = 480;
        img.height = 300;

        const ime = document.createElement("span");
        ime.textContent = s.zaglavie;

        karta.append(img, ime);
        galeriya.append(karta);
    }

    broy.textContent = "Показани: " + snimki.length + " от " + snimki.length;
}

// Показва снимката в голям размер
function izberi(snimka) {
    golyama.src = "images/" + snimka.fail;
    // Задача 4: довърши функцията
}

// Бутоните за категориите
document.querySelector(".filtri").addEventListener("click", function (event) {
    const buton = event.target.closest(".filtar");
    if (!buton) return;
    document.querySelectorAll(".filtar").forEach(b => b.classList.toggle("aktiven", b === buton));
    pokazhi(buton.dataset.kategoriya);
});

// Щракване върху карта
document.querySelector("#galeriya").addEventListener("click", function (event) {
    const karta = event.target.closest(".karta");
    if (!karta) return;
    const snimka = snimki.find(s => s.id === Number(karta.dataset.id));
    izberi(snimka);
});

// Задача 5: добавяне на снимка от формуляра

pokazhi("vsichki");
