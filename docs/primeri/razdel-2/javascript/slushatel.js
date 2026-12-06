// HTML е само структура; поведението е тук.
const buton = document.querySelector("#buton");
const broy = document.querySelector("#broy");
let natiskaniya = 0;

buton.addEventListener("click", function () {
    natiskaniya++;
    broy.textContent = `Натискания: ${natiskaniya}`;
});
