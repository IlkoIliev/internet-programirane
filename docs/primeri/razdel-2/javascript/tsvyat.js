const kutiya = document.querySelector("#kutiya");
const kod = document.querySelector("#kod");

// Връща случайно цяло число от 0 до 255 включително
function sluchayno() {
    return Math.floor(Math.random() * 256);
}

document.querySelector("#smeni").addEventListener("click", function () {
    const tsvyat = `rgb(${sluchayno()}, ${sluchayno()}, ${sluchayno()})`;
    kutiya.style.backgroundColor = tsvyat;
    kod.textContent = `Текущ цвят: ${tsvyat}`;
});
