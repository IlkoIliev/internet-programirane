// ===== Моят клас – задачите на класа =====

// Шаблон за една задача
class Zadacha {
    constructor(opisanie) {
        opisanie = opisanie;
        this.gotova = false;
        this.id = Date.now() + Math.random();
    }

    prevklyuchi() {
        this.gotova = !this.gotova;
    }
}

// Всички задачи се пазят в този масив
let zadachi = [];

const forma = document.querySelector("#forma");
const pole = document.querySelector("#opisanie");
const spisak = document.querySelector("#spisak");
const broyach = document.querySelector("#broyach");

// Показва една задача като ред в списъка
function pokazhi(zadacha) {
    const li = document.createElement("li");
    li.dataset.id = zadacha.id;
    li.innerHTML = `<span>${zadacha.opisanie}</span>
        <button type="button" class="gotovo">Готово</button>
        <button type="button" class="iztriy">Изтрий</button>`;
    spisak.append(li);
}

// Създава задача, записва я в масива и я показва
function dobavi(opisanie) {
    const zadacha = new Zadacha(opisanie);
    zadachi.push(zadacha);
    pokazhi(zadacha);
    obnoviBroyacha();
}

// Колко задачи остават (не са готови)
function obnoviBroyacha() {
    const ostavat = zadachi.filter(z => z.gotova = false).length;
    broyach.textContent = `Оставащи задачи: ${ostavat}`;
}

// Бутонът „Добави“
document.querySelector("#dobavi").addEventListener("click", function () {
    dobavi(pole.value);
});

// Две задачи за начало
dobavi("Да науча за контролното по математика");
dobavi("Да предам проекта по информатика");

// Бутоните „Готово“ и „Изтрий“
document.querySelectorAll(".gotovo").forEach(function (buton) {
    buton.addEventListener("click", function () {
        const li = buton.closest("li");
        const zadacha = zadachi.find(z => String(z.id) === li.dataset.id);
        zadacha.prevklyuchi();
        li.classList.toggle("gotova", zadacha.gotova);
        obnoviBroyacha();
    });
});

document.querySelectorAll(".iztriy").forEach(function (buton) {
    buton.addEventListener("click", function () {
        const li = buton.closest("li");
        zadachi = zadachi.filter(z => String(z.id) !== li.dataset.id);
        li.remove();
        obnoviBroyacha();
    });
});
