# Урок 7. Увод в JavaScript. Работа с обекти и събития

**Раздел 2: Разработка на външен интерфейс (front-end) на уеб приложения**  
**Времетраене:** 2 учебни часа (90 минути)  
**Предварителни знания:** Урок 1 (HTML), Урок 3 (DevTools – т. 5 „Панел Console“) и Урок 4 (формуляри) от Раздел 2; основи на програмирането (променливи, условия, цикли, функции) от предходните години.

<style>
.jsrun{border:2px solid #cfe2ee;border-top:0;border-radius:0 0 10px 10px;margin:-1.1em 0 1.2em;padding:8px 10px;background:#f7fbfd}
.jsrun .upr{display:flex;flex-wrap:wrap;gap:6px 8px;align-items:center}
.jsrun button{font:inherit;font-size:.82em;padding:3px 10px;border:1px solid #8aa9bb;border-radius:6px;background:#fff;color:#082d46;cursor:pointer}
.jsrun button.run{background:#174967;border-color:#174967;color:#fff;font-weight:600}
.jsrun .bel{font-size:.78em;color:#46738d;margin-left:auto}
.jsrun .izhod{margin-top:8px;font:13px/1.5 Consolas,"DejaVu Sans Mono",monospace;background:#fff;border:1px solid #d5e3ec;border-radius:6px;min-height:2.2em;max-height:260px;overflow:auto;padding:4px 0}
.jsrun .izhod:empty::before{content:"Натисни „▶ Изпълни“ – тук ще се появи резултатът от console.log.";color:#7b8f9c;padding:0 10px;font-family:Arial,sans-serif;font-size:12px}
.jsrun .red{padding:1px 10px;border-bottom:1px solid #eef3f6;white-space:pre-wrap;word-break:break-word}
.jsrun .red.greshka{background:#fdecea;color:#a1251b}
.jsrun .red.preduprezhdenie{background:#fff7e0;color:#7a5600}
.jsrun .red.sabitie{color:#46738d;font-style:italic}
.jsrun iframe.pregled{display:block;width:100%;height:150px;margin-top:8px;border:2px solid #174967;border-radius:6px;background:#fff}
.jsrun :focus-visible,.highlight code[contenteditable="true"]:focus-visible{outline:3px solid #ffb62e;outline-offset:2px}
.highlight code[contenteditable="true"]{background:#fffdf3}
.roli{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:10px;margin:12px 0}
.roli div{border-radius:10px;padding:10px 12px;border:2px solid}
.roli b{display:block;font-size:1.05em;margin-bottom:2px}
.roli .h{border-color:#e67e22;background:#fdf2e9}.roli .c{border-color:#2e86c1;background:#eaf2f8}.roli .j{border-color:#b7950b;background:#fef9e7}
</style>

## Какво ще научите

След урока ще можеш да:

- обясняваш каква е ролята на JavaScript до HTML и CSS;
- свързваш JavaScript със страница по правилния начин (външен файл и `defer`);
- използваш **Console** за изпълнение на код и за откриване на грешки;
- работиш с променливи (`let`, `const`), основни типове данни, шаблонни низове и строго сравнение `===`;
- създаваш **обекти** със свойства и методи, променяш ги, обхождаш ги и ги групираш в масиви;
- създаваш обекти по шаблон с **клас**;
- намираш елементи в страницата и променяш съдържанието и класовете им;
- реагираш на действия на потребителя чрез **събития** и `addEventListener`.

| Тема | Ниво в урока |
|---|---|
| Ролята на JavaScript; свързване със страница; `defer` | **основно умение**, т. 1–2 |
| Console; променливи, типове данни, оператори | **основно умение**, т. 3–4 |
| Обекти: свойства, методи, `this`, добавяне и изтриване, масиви от обекти | **основно умение**, т. 5.1–5.5 |
| Класове: `class`, `constructor`, `new` | начално запознаване, т. 5.6 |
| Работа със страницата: `querySelector`, `textContent`, `classList`, `createElement` | **основно умение**, т. 6 (подробно – в темата за DOM) |
| Събития: `addEventListener`, `click`, `input`, `submit`, `keydown`, обектът `event` | **основно умение**, т. 7.1–7.4 |
| Делегиране на събития | начално запознаване, т. 7.5 |

**Основните умения** ще използваш в упражнението и във всяка следваща тема. Темите за **начално запознаване** – класове и делегиране – е достатъчно да прилагаш по образеца от урока.

!!! tip "Как се работи с примерите в урока"
    Под много от примерите има бутон **▶ Изпълни**. Кодът се изпълнява в отделна, защитена рамка, а резултатът от `console.log` се показва под него. С **✎ Промени кода** можеш да пишеш направо в примера, а с **↺ Върни** – да възстановиш оригинала. Същото можеш да правиш и в **Console** на DevTools (F12).

## 1. Какво е JavaScript?

**JavaScript** е език за програмиране, който добавя **поведение** към уеб страниците: реакция на щракване, проверка на формуляр, смяна на съдържанието без презареждане. Трите технологии на front-end имат различни роли:

<div class="roli">
<div class="h"><b>HTML – структура</b>Какво има на страницата: заглавия, текст, бутони, формуляри.</div>
<div class="c"><b>CSS – вид</b>Как изглежда: цветове, шрифтове, подредба.</div>
<div class="j"><b>JavaScript – поведение</b>Какво се случва, когато потребителят направи нещо.</div>
</div>

Основни характеристики:

- **Изпълнява се в браузъра** (на страната на клиента). Не е нужна допълнителна инсталация – всеки съвременен браузър има вграден JavaScript двигател.
- **Не се компилира предварително от програмиста.** Пишеш текст, браузърът го прочита и изпълнява при зареждане на страницата. Съвременните двигатели (V8 в Chrome и Edge, SpiderMonkey във Firefox) вътрешно превеждат кода до машинни инструкции, за да е бърз.
- **Работи с документа.** Браузърът представя страницата като дърво от обекти – **DOM** (Document Object Model). JavaScript може да чете и променя това дърво, а оттам и това, което се вижда.
- **Използва се и извън браузъра** – например за сървърни приложения с Node.js.

!!! note "JavaScript и Java"
    Въпреки сходните имена, JavaScript и Java са **различни** езици. Името е избрано през 1995 г. по маркетингови причини.

## 2. Къде се пише JavaScript

### 2.1. Три начина

**Вътрешен скрипт** – кодът е в елемента `<script>` в самата страница. Удобен за малки опити.

```html
<body>
    <p id="saobshtenie">Този текст ще бъде сменен.</p>
    <script>
        console.log("Здравей, JavaScript!");
        document.getElementById("saobshtenie").textContent = "Текстът е сменен от вътрешен скрипт.";
    </script>
</body>
```

[Отвори примера](../../primeri/razdel-2/javascript/vatreshen.html){: target="_blank" }

**Външен файл** – кодът е в отделен файл с разширение `.js`, свързан с `<script src="…">`. Това е **препоръчителният** начин: HTML остава чист, а един файл може да се ползва от много страници.

```html
<head>
    <script src="vanshen.js" defer></script>
</head>
```

[Отвори примера](../../primeri/razdel-2/javascript/vanshen.html){: target="_blank" }

**HTML атрибут за събитие** – кодът е в атрибут като `onclick`:

```html
<button type="button" onclick="this.textContent = 'Натиснат!'">Натисни ме</button>
```

[Отвори примера](../../primeri/razdel-2/javascript/atribut.html){: target="_blank" }

Работи, но смесва структура и поведение, а при много бутони кодът се повтаря. В съвременната разработка се използва `addEventListener` (т. 7).

### 2.2. Кога се изпълнява скриптът?

Браузърът чете HTML **отгоре надолу**. Когато стигне до обикновен `<script>`, спира, изпълнява го и чак тогава продължава. Ако скриптът е в `<head>` и търси бутон от `<body>`, бутонът **още не съществува**:

[Отвори примера със скрипт в head без defer](../../primeri/razdel-2/javascript/bez-defer.html){: target="_blank" } – натисни бутона, после отвори **Console**. Ще видиш:

```text
Uncaught TypeError: Cannot read properties of null (reading 'addEventListener')
```

`null` означава „няма такъв елемент“. Има два правилни начина да го избегнеш:

| Запис | Кога се изпълнява | Кога се използва |
|---|---|---|
| `<script src="app.js" defer>` в `<head>` | След като целият HTML е прочетен, по реда на скриптовете | **Препоръчително** за скриптове, които работят със страницата |
| `<script src="app.js">` в края на `<body>` | Когато браузърът стигне до него – страницата отгоре вече е прочетена | Също работи; често се среща в по-стар код |
| `<script src="app.js" async>` | Веднага щом файлът се изтегли – **редът не е гарантиран** | Независими скриптове, например статистика за посещенията |

!!! warning "`defer` работи само с външни файлове"
    За вграден `<script>` без `src` браузърът пренебрегва `defer` – кодът се изпълнява веднага. Проверено в Chromium: вграден `<script defer>` в `<head>` не намира елемент от `<body>`.

!!! note "`document.write`"
    В по-стари примери ще срещнеш `document.write("…")`. Не го използвай: ако се изпълни след зареждането на страницата, **изтрива цялото ѝ съдържание**. За промяна на текст има `textContent` (т. 6).

## 3. Console – първият ти инструмент

**Console** в DevTools ([Урок 3, т. 5](urok-03-instrumenti-za-razrabotchitsi.md#5-console)) прави две неща: показва съобщенията и грешките на страницата и изпълнява код, който пишеш.

```js
console.log("Здравей!");            // обикновено съобщение
console.log("Сбор:", 2 + 3);        // няколко стойности наведнъж
console.warn("Внимание");           // предупреждение (жълто)
console.error("Нещо се обърка");    // грешка (червено)
console.table([{ ime: "Мария", ocenka: 6 }, { ime: "Иван", ocenka: 5 }]);
```

<div class="jsrun"></div>

!!! tip "Как да четеш грешка"
    Червеното съобщение казва **вида** на грешката, **причината** и **файла и реда** вдясно. Щракни върху файла – DevTools отваря кода точно на този ред. Най-честите грешки в началото:

    | Съобщение | Какво означава |
    |---|---|
    | `Cannot read properties of null (reading '…')` | Търсиш свойство на елемент, който не е намерен (грешен селектор или скриптът е изпълнен твърде рано) |
    | `… is not defined` | Името на променлива или функция е сгрешено или не е създадено |
    | `Assignment to constant variable` | Опит да се смени стойността на `const` |
    | `Unexpected token` | Синтактична грешка – липсваща скоба, запетая или кавичка |

## 4. Променливи, типове данни и оператори

### 4.1. `let` и `const`

```js
let vazrast = 17;        // let – стойността може да се променя
vazrast = 18;
console.log(vazrast);    // 18

const ime = "Мария";     // const – не може да се присвои нова стойност
console.log(ime);
ime = "Иван";            // грешка
```

<div class="jsrun"></div>

**Правило:** използвай `const` по подразбиране, а `let` – само когато стойността ще се променя. Ключовата дума `var` е от по-старите версии на езика; има различни правила за видимост и в нов код не се използва.

!!! note "`const` и обектите"
    `const` забранява **ново присвояване** на променливата, но не забранява промяна **вътре** в обекта: `const ucenik = { ocenka: 5 }; ucenik.ocenka = 6;` е напълно правилно. Затова обектите и масивите почти винаги се създават с `const`.

### 4.2. Типове данни

| Тип | Пример | Бележка |
|---|---|---|
| Число (`number`) | `17`, `5.5`, `-3` | Цели и дробни числа са един тип |
| Низ (`string`) | `"Мария"`, `'клас'`, `` `12 Б` `` | Три вида кавички |
| Булев (`boolean`) | `true`, `false` | Резултат от сравнения |
| `undefined` | `let x;` | Променлива без стойност; липсващо свойство |
| `null` | `null` | „Нарочно няма стойност“ – например `querySelector` не намира елемент |
| Масив | `["ябълка", "банан"]` | Подреден списък; номерата започват от 0 |
| Обект | `{ ime: "Иван", vazrast: 17 }` | Двойки ключ – стойност (т. 5) |

JavaScript е **динамично типизиран**: една и съща променлива може да съдържа първо число, после низ. Типът се проверява с `typeof`:

```js
console.log(typeof 17, typeof "текст", typeof true);   // number string boolean
console.log(typeof [1, 2], Array.isArray([1, 2]));      // object true – масивът е вид обект
```

<div class="jsrun"></div>

### 4.3. Шаблонни низове

С обратни кавички (`` ` ``) можеш да вмъкваш стойности направо в текста чрез `${…}`:

```js
const ime = "Мария";
const klas = 12;
console.log(`Здравей, ${ime}! Ти си в ${klas}. клас.`);
console.log(`Догодина: ${klas + 1}. клас`);
```

<div class="jsrun"></div>

### 4.4. Оператори и сравнение

Аритметичните оператори са `+ - * / %`. Внимавай с `+` при низове – той **слепва**:

```js
console.log("5" + 3);   // "53" – низ
console.log("5" - 3);   // 2    – числото е преобразувано
console.log(19.99 * 5); // 99.94999999999999
console.log((19.99 * 5).toFixed(2)); // "99.95"
```

<div class="jsrun"></div>

!!! note "Защо 19.99 × 5 не е точно 99.95?"
    Компютърът пази дробните числа в двоична система и повечето десетични дроби не могат да се запишат точно – затова и `0.1 + 0.2` дава `0.30000000000000004`. Това не е грешка на JavaScript, а е така в почти всички езици. За показване закръгляй с `toFixed(2)`.

**Сравнение:** `===` проверява и **стойността**, и **типа**; `==` преобразува типовете, преди да сравни, и дава изненадващи резултати:

```js
console.log(5 === 5);    // true
console.log(5 === "5");  // false – различни типове
console.log(5 == "5");   // true  – "5" е превърнат в число
console.log(0 == "");    // true  – изненада!
```

<div class="jsrun"></div>

**Правило:** винаги използвай `===` и `!==`.

## 5. Обекти

### 5.1. Какво е обект?

**Обектът** събира свързани данни на едно място като двойки **ключ: стойност**. Ключът се нарича **свойство**. Стойността може да е от всякакъв тип – число, низ, масив, друг обект или функция.

```js
const ucenik = {
    ime: "Мария",          // свойство: стойност
    klas: "12 Б",
    ocenki: [6, 5, 6],     // масив като стойност
    aktiven: true
};

console.log(ucenik);
console.log(ucenik.ime);         // точкова нотация
console.log(ucenik["klas"]);     // нотация със скоби
console.log(ucenik.ocenki[0]);   // първата оценка
console.log(ucenik.telefon);     // undefined – няма такова свойство
```

<div class="jsrun"></div>

**Кога скоби?** Когато името на свойството е в променлива или съдържа знаци, които не са позволени в име – например интервал или тире:

```js
const ucenik = { ime: "Мария", "lyubim predmet": "информатика" };
const koeto = "ime";
console.log(ucenik[koeto]);               // "Мария" – името е в променлива
console.log(ucenik["lyubim predmet"]);    // името съдържа интервал
```

<div class="jsrun"></div>

### 5.2. Добавяне, промяна и изтриване на свойства

Обектите в JavaScript са **гъвкави** – свойства могат да се добавят и премахват по всяко време:

```js
const ucenik = { ime: "Иван", vazrast: 17 };

ucenik.grad = "Пловдив";      // няма такова свойство → създава се
ucenik.vazrast = 18;          // има такова свойство → стойността се сменя
delete ucenik.grad;           // свойството се премахва

console.log(ucenik);
console.log(ucenik.grad);           // undefined
console.log("vazrast" in ucenik);   // true – проверка дали свойството съществува
```

<div class="jsrun"></div>

!!! warning "Правописна грешка не дава грешка"
    `ucenik.vazrst = 19` **не** сменя възрастта – създава ново свойство `vazrst`. JavaScript не те предупреждава. Ако нещо „не се променя“, разгледай обекта с `console.log` – често ще видиш свойство с грешно име.

### 5.3. Методи и `this`

**Метод** е функция, която е свойство на обект. Вътре в метода `this` означава **самия обект**, затова методът има достъп до другите му свойства:

```js
const ucenik = {
    ime: "Мария",
    ocenki: [6, 5, 6],
    pozdrav() {
        return `Здравей, аз съм ${this.ime}!`;
    },
    sreden() {
        let sbor = 0;
        for (const o of this.ocenki) {
            sbor += o;
        }
        return sbor / this.ocenki.length;
    }
};

console.log(ucenik.pozdrav());
console.log(ucenik.sreden().toFixed(2));
```

<div class="jsrun"></div>

Записът `pozdrav() { … }` е кратка форма на `pozdrav: function () { … }` – двете са равностойни.

!!! warning "Стрелкова функция като метод"
    Стрелковите функции (`() => …`) **нямат собствено `this`**. Ако напишеш `pozdrav: () => this.ime`, `this` няма да е обектът и резултатът ще е `undefined`. За методи използвай краткия запис по-горе.

### 5.4. Масив от обекти

Най-често данните са **списък от обекти** – ученици, задачи, продукти. Масивът се обхожда с `for…of` или с методите на масивите:

```js
const uchenici = [
    { ime: "Мария", ocenka: 5.5 },
    { ime: "Иван", ocenka: 6 },
    { ime: "Георги", ocenka: 4.8 }
];

for (const u of uchenici) {
    if (u.ocenka > 5) {
        console.log(`${u.ime}: ${u.ocenka.toFixed(2)}`);
    }
}

const otlichni = uchenici.filter(u => u.ocenka >= 5.5);   // нов масив само с отличниците
console.log(otlichni.length);
uchenici.push({ ime: "Ана", ocenka: 6 });                 // добавяне в края
console.table(uchenici);
```

<div class="jsrun"></div>

### 5.5. Обхождане на свойствата

| Функция | Връща | Пример за `{ ime: "Иван", vazrast: 17 }` |
|---|---|---|
| `Object.keys(obj)` | масив с имената на свойствата | `["ime", "vazrast"]` |
| `Object.values(obj)` | масив със стойностите | `["Иван", 17]` |
| `Object.entries(obj)` | масив от двойки `[ключ, стойност]` | `[["ime", "Иван"], ["vazrast", 17]]` |

```js
const ucenik = { ime: "Иван", vazrast: 17, grad: "София" };
console.log(Object.keys(ucenik));
for (const [kluch, stoynost] of Object.entries(ucenik)) {
    console.log(`${kluch} → ${stoynost}`);
}
```

<div class="jsrun"></div>

### 5.6. Класове – шаблон за обекти

*Ниво: начално запознаване – прилагаш по образец.*

Когато ти трябват **много обекти с еднакъв вид** – например всички задачи в списък – удобно е да опишеш шаблона веднъж. Това прави **класът**:

```js
class Zadacha {
    constructor(opisanie) {
        this.opisanie = opisanie;   // свойствата се създават в constructor
        this.gotova = false;
    }

    prevklyuchi() {                 // метод – общ за всички задачи
        this.gotova = !this.gotova;
    }

    tekst() {
        return `${this.gotova ? "✔" : "☐"} ${this.opisanie}`;
    }
}

const a = new Zadacha("Да науча за контролното");   // new създава нов обект по шаблона
const b = new Zadacha("Да предам проекта");
a.prevklyuchi();
console.log(a.tekst());
console.log(b.tekst());
console.log(a);
```

<div class="jsrun"></div>

- `constructor` се изпълнява автоматично при `new` и подготвя новия обект.
- Методите се пишат **без** `function` и **без** запетаи между тях.
- Без `new` класът не може да се използва: `Zadacha("…")` дава грешка `Class constructor Zadacha cannot be invoked without 'new'`.

Класовете са **начално запознаване** – подробно ще ги срещнеш в следващите раздели (C# и ASP.NET Core използват същата идея).

## 6. Работа със страницата (DOM)

Обектът `document` представя заредената страница. Чрез него JavaScript намира елементи и ги променя. Тук е само необходимото за работа със събития; подробно DOM се изучава в [Урок 8](urok-08-dom.md).

### 6.1. Намиране на елементи

| Метод | Връща |
|---|---|
| `document.querySelector("css селектор")` | **първия** елемент, който отговаря, или `null` |
| `document.querySelectorAll("css селектор")` | **всички** такива елементи (списък) |
| `document.getElementById("id")` | елемента с това `id` (без `#`) или `null` |

`querySelector` приема същите селектори като CSS: `"#buton"`, `".karta"`, `"nav a"`, `"input[name='pol']:checked"`.

### 6.2. Промяна на съдържание, класове и стил

```html
<p id="saobshtenie">Стар текст</p>
```

```js
const p = document.querySelector("#saobshtenie");
p.textContent = "Нов текст";          // сменя текста
p.classList.add("vazhno");            // добавя CSS клас
p.classList.toggle("skrit");          // добавя, ако го няма; маха, ако го има
p.style.color = "darkred";            // стил – за единични промени; за повече – клас
console.log(p.outerHTML);
```

<div class="jsrun" data-html="&lt;p id=&quot;saobshtenie&quot;&gt;Стар текст&lt;/p&gt;"></div>

!!! danger "`textContent` срещу `innerHTML`"
    `innerHTML` тълкува низа като **HTML**. Ако в него има текст, въведен от потребителя, той може да вмъкне елемент, който изпълнява код:

    ```js
    poleto.innerHTML = vavedenoOtPotrebitelya;   // ОПАСНО
    poleto.textContent = vavedenoOtPotrebitelya; // безопасно – винаги е само текст
    ```

    Проверено в Chromium: низът `<img src="x" onerror="…">`, поставен с `innerHTML`, изпълнява кода в `onerror`. Затова **текст от потребителя – винаги с `textContent`**. `innerHTML` използвай само за HTML, който си написал сам.

### 6.3. Създаване и премахване на елементи

```js
const spisak = document.querySelector("#spisak");
const li = document.createElement("li");   // нов елемент, още не е в страницата
li.textContent = "Нова точка";
spisak.append(li);                          // вече се вижда
spisak.firstElementChild.remove();          // премахва първия елемент
```

<div class="jsrun" data-html="&lt;ul id=&quot;spisak&quot;&gt;&lt;li&gt;Първа точка&lt;/li&gt;&lt;li&gt;Втора точка&lt;/li&gt;&lt;/ul&gt;"></div>

## 7. Събития

### 7.1. Какво е събитие?

**Събитие** е сигнал, че нещо се е случило: потребителят е щракнал, написал е буква, изпратил е формуляр, страницата се е заредила. Програмата **се абонира** за събитие с функция – **обработчик** – и браузърът я извиква всеки път, когато събитието настъпи.

| Събитие | Кога настъпва | Типичен елемент |
|---|---|---|
| `click` | щракване (или Enter/интервал върху бутон) | бутон, връзка, всеки елемент |
| `input` | при всяка промяна на стойността на поле | `<input>`, `<textarea>` |
| `change` | стойността е променена и полето е напуснато (за отметки и списъци – веднага) | `<select>`, отметка, радиобутон |
| `submit` | изпращане на формуляр (бутон `submit` или Enter в поле) | `<form>` |
| `keydown` | натискане на клавиш | поле, `document` |
| `mouseover` / `mouseout` | курсорът влиза в елемента / излиза от него | всеки елемент |
| `DOMContentLoaded` | HTML е прочетен и DOM е готов | `document` |
| `load` | заредени са и изображенията, стиловете и т.н. | `window` |
| `resize` | промяна на размера на прозореца | `window` |

### 7.2. `addEventListener`

```js
const buton = document.querySelector("#buton");
let broy = 0;

buton.addEventListener("click", function () {
    broy++;
    buton.textContent = `Натиснат ${broy} пъти`;
});
console.log("Обработчикът е добавен – натисни бутона в рамката.");
```

<div class="jsrun" data-html="&lt;button type=&quot;button&quot; id=&quot;buton&quot;&gt;Натисни ме&lt;/button&gt;"></div>

Обърни внимание: подава се **самата функция**, без да се извиква. `addEventListener("click", obraboti)` е правилно; `addEventListener("click", obraboti())` изпълнява функцията веднага, още при добавянето.

**Защо `addEventListener`, а не `onclick`?** Към един елемент могат да се добавят **няколко** обработчика за едно и също събитие, а HTML остава без код. Елементът и обработчиците му се виждат в DevTools: **Elements → Event Listeners** ([Урок 3, т. 4.5](urok-03-instrumenti-za-razrabotchitsi.md#45-elements)).

### 7.3. Обектът `event`

Браузърът подава на обработчика обект с подробности за събитието:

| Свойство / метод | Какво дава |
|---|---|
| `event.target` | елементът, върху който е станало събитието |
| `event.key` | натиснатият клавиш: `"a"`, `"Enter"`, `"ArrowUp"` |
| `event.type` | видът на събитието: `"click"`, `"keydown"` |
| `event.preventDefault()` | спира действието по подразбиране (изпращане на формуляр, отваряне на връзка) |

```js
const pole = document.querySelector("#pole");
const izhod = document.querySelector("#izhod");

pole.addEventListener("input", function () {
    izhod.textContent = `Написал си ${pole.value.length} знака.`;
});
pole.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        console.log("Натисна Enter. Стойност:", pole.value);
    }
});
```

<div class="jsrun" data-html="&lt;input id=&quot;pole&quot; placeholder=&quot;Пиши тук и натисни Enter&quot;&gt; &lt;p id=&quot;izhod&quot;&gt;Написал си 0 знака.&lt;/p&gt;"></div>

### 7.4. Формуляр и `submit`

Когато работиш с формуляр, слушай събитието **`submit` на формуляра**, а не `click` на бутона. Така работят и бутонът, и Enter в полето, а проверките от [Урок 4, т. 10](urok-04-formulyari.md#10) (`required`, `type="email"`) се изпълняват **преди** събитието. С `event.preventDefault()` спираш изпращането към сървър и обработваш данните на страницата:

```js
const forma = document.querySelector("#forma");
const spisak = document.querySelector("#spisak");

forma.addEventListener("submit", function (event) {
    event.preventDefault();                  // не презареждай страницата
    const ime = forma.elements.ime.value.trim();
    const li = document.createElement("li");
    li.textContent = ime;                    // textContent – безопасно
    spisak.append(li);
    forma.reset();
});
```

<div class="jsrun" data-html="&lt;form id=&quot;forma&quot;&gt;&lt;label for=&quot;ime&quot;&gt;Име: &lt;/label&gt;&lt;input id=&quot;ime&quot; name=&quot;ime&quot; required&gt; &lt;button&gt;Добави&lt;/button&gt;&lt;/form&gt;&lt;ul id=&quot;spisak&quot;&gt;&lt;/ul&gt;"></div>

### 7.5. Делегиране на събития

*Ниво: начално запознаване – прилагаш по образец.*

Когато елементите се добавят **динамично** (например нов ред в списък), не е нужно да добавяш обработчик на всеки нов бутон. Добави **един** обработчик на общия родител и провери с `event.target` кой елемент е натиснат. Това се нарича **делегиране**:

```js
const spisak = document.querySelector("#spisak");

spisak.addEventListener("click", function (event) {
    const buton = event.target.closest("button.iztriy");
    if (!buton) return;                      // щракнато е другаде
    buton.closest("li").remove();
    console.log("Изтрит е ред. Остават:", spisak.children.length);
});
```

<div class="jsrun" data-html="&lt;ul id=&quot;spisak&quot;&gt;&lt;li&gt;Математика &lt;button class=&quot;iztriy&quot; type=&quot;button&quot;&gt;Изтрий&lt;/button&gt;&lt;/li&gt;&lt;li&gt;Физика &lt;button class=&quot;iztriy&quot; type=&quot;button&quot;&gt;Изтрий&lt;/button&gt;&lt;/li&gt;&lt;li&gt;История &lt;button class=&quot;iztriy&quot; type=&quot;button&quot;&gt;Изтрий&lt;/button&gt;&lt;/li&gt;&lt;/ul&gt;"></div>

`closest(селектор)` търси най-близкия елемент нагоре по дървото (включително самия елемент), който отговаря на селектора. Така работи, дори ако бутонът съдържа икона или друг вложен елемент.

## 8. Пример: бутон, който сменя цвета

Задачата от практическата част: страница с бутон, който при натискане сменя цвета на елемент на случаен цвят.

```js
const kutiya = document.querySelector("#kutiya");

function sluchayno() {
    return Math.floor(Math.random() * 256);   // цяло число от 0 до 255
}

document.querySelector("#smeni").addEventListener("click", function () {
    const tsvyat = `rgb(${sluchayno()}, ${sluchayno()}, ${sluchayno()})`;
    kutiya.style.backgroundColor = tsvyat;
    console.log("Нов цвят:", tsvyat);
});
```

<div class="jsrun" data-html="&lt;div id=&quot;kutiya&quot; style=&quot;padding:18px;border-radius:8px;background:#d6ecfa&quot;&gt;Цветът на тази кутия се сменя.&lt;/div&gt;&lt;button type=&quot;button&quot; id=&quot;smeni&quot; style=&quot;margin-top:8px&quot;&gt;Смени цвета&lt;/button&gt;"></div>

[Отвори примера като отделна страница](../../primeri/razdel-2/javascript/tsvyat.html){: target="_blank" }

Съставните части са тези от целия урок: **намиране** на елементи (`querySelector`), **функция** (`sluchayno`), **шаблонен низ**, **събитие** (`click`) и **промяна** на страницата (`style`).

## 9. Откриване на грешки в JavaScript

| Симптом | Къде гледаш | Честа причина |
|---|---|---|
| Нищо не става при щракване | **Console** – има ли червена грешка | Скриптът е изпълнен преди елементите (липсва `defer`); грешен селектор (`null`) |
| Няма грешка, но нищо не става | **Elements → Event Listeners** на бутона | Обработчикът не е добавен към този елемент; събитието е сгрешено (`"clik"`) |
| Формулярът презарежда страницата | Кода на обработчика | Липсва `event.preventDefault()` или се слуша `click` вместо `submit` |
| Стойността е „странна“ | `console.log(стойност, typeof стойност)` | Число, прочетено от поле, е **низ** (`"5" + 1` дава `"51"`); използвай `Number(...)` |
| Свойство „не се променя“ | `console.log(obekt)` | Грешно изписано име на свойство (т. 5.2) |
| Не е ясно какво се случва стъпка по стъпка | **Sources** – точка на прекъсване ([Урок 3, т. 6](urok-03-instrumenti-za-razrabotchitsi.md#6-sources)) | – |

## 10. Интерактивна лаборатория

[**Отвори „JS конзола“**](../../interaktivni/razdel-2/js-konzola.html){: target="_blank" } – пишеш JavaScript и веднага виждаш резултата, обектите като разгъваемо дърво и страницата, която кодът променя. Мисиите проверяват автоматично обекти, методи, класове и събития.

## 11. Обобщение

JavaScript добавя поведение към страницата, която HTML описва и CSS оформя. Свързва се като външен файл с `defer`, за да се изпълни, след като HTML е прочетен. Console показва грешките и изпълнява код. Стойностите се пазят в променливи – с `const` по подразбиране и с `let`, когато ще се променят – и се сравняват с `===`. Обектите събират свързани данни като двойки ключ: стойност; свойствата им се добавят, променят и изтриват по всяко време, а методите използват `this`, за да достигнат до тях. Масивите от обекти се обхождат с `for…of` и `filter`, а класът е шаблон, по който `new` създава много еднакви обекти. Чрез `document` JavaScript намира елементи, сменя текста им с `textContent` (безопасно за потребителски текст), класовете с `classList` и създава нови с `createElement`. Събитията свързват действията на потребителя с кода: `addEventListener` добавя обработчик, обектът `event` дава подробности, `preventDefault` спира действието по подразбиране, а делегирането обработва динамично добавени елементи с един обработчик.

## 12. Ключови понятия

| Понятие | Определение |
|---|---|
| **JavaScript** | Език за програмиране, който добавя поведение към уеб страниците; изпълнява се в браузъра. |
| **`defer`** | Атрибут на външен `<script>`: изпълнява скрипта, след като целият HTML е прочетен. |
| **Console** | Панел в DevTools за съобщения, грешки и изпълнение на код. |
| **`let` / `const`** | Променлива, чиято стойност може да се сменя / която не може да получи нова стойност. |
| **Шаблонен низ** | Низ в обратни кавички с вмъкнати стойности `${…}`. |
| **`===`** | Строго сравнение – стойност и тип. |
| **Обект** | Колекция от свойства ключ: стойност. |
| **Свойство** | Именувана стойност в обект. |
| **Метод** | Функция, която е свойство на обект. |
| **`this`** | В метод – обектът, на който методът принадлежи. |
| **Клас** | Шаблон за създаване на еднакви обекти; `new` създава обект по него. |
| **DOM** | Представянето на страницата като дърво от обекти, достъпно за JavaScript. |
| **`textContent` / `innerHTML`** | Текстово съдържание (безопасно) / HTML съдържание (тълкува етикети). |
| **Събитие** | Сигнал, че нещо се е случило – щракване, въвеждане, изпращане. |
| **Обработчик** | Функция, която браузърът изпълнява при събитие. |
| **`event.preventDefault()`** | Спира действието по подразбиране на събитието. |
| **Делегиране** | Един обработчик на родителя обработва събития на много (и нови) вложени елементи. |

## 13. Контролни въпроси

1. Каква е ролята на HTML, CSS и JavaScript в една страница?
2. Защо скрипт в `<head>` без `defer` не може да добави обработчик към бутон от `<body>`? Какво съобщение ще видиш в Console?
3. Каква е разликата между `defer` и `async`? Защо `defer` не помага за вграден скрипт?
4. Кога използваш `const` и кога `let`? Може ли да промениш свойство на обект, създаден с `const`?
5. Какво ще изведе `console.log("5" + 3)` и защо?
6. Защо `5 == "5"` е `true`, а `5 === "5"` – `false`? Кое да използваш?
7. Какво става, ако присвоиш стойност на свойство, което обектът няма? Какво става при `delete`?
8. Кога е нужна нотацията със скоби `obekt["ime"]`?
9. Какво означава `this` в метод? Защо стрелкова функция не е подходяща за метод?
10. Какво връщат `Object.keys`, `Object.values` и `Object.entries`?
11. За какво служат `class`, `constructor` и `new`?
12. Защо текст, въведен от потребителя, се показва с `textContent`, а не с `innerHTML`?
13. Защо при формуляр е по-добре да слушаш `submit`, а не `click` на бутона?
14. Какво прави `event.preventDefault()`? Дай два примера.
15. Какво е делегиране на събития и кога е полезно?
16. Нищо не се случва при щракване на бутон. Опиши три проверки в DevTools, които ще направиш.

## 14. Домашна работа

1. **Обект „Книга“.** Създай обект `kniga` със свойства `zaglavie`, `avtor`, `godina` и метод `rezyume()`, който връща `Книгата „…“ е написана от … през … г.` Добави свойство `stranitsi`, после го изтрий. Провери всяка стъпка с `console.log`.
2. **Масив от обекти.** Създай масив от поне пет ученици с `ime` и `ocenka`. Изведи в Console само тези с оценка над 5 и средния успех на всички, закръглен до два знака.
3. **Страница.** Направи страница с текстово поле и бутон „Добави“. При натискане текстът се появява като нов елемент под формата. Използвай `submit`, `preventDefault`, `createElement` и `textContent`. Добави бутон „Изтрий“ към всеки нов елемент и го обработи с делегиране.

## 15. Какво да запомните

- JavaScript – **поведение**; HTML – структура; CSS – вид.
- Външен файл + **`defer`**. Без него скрипт в `<head>` не намира елементите (`null`).
- Червената грешка в **Console** казва какво, защо и на кой ред.
- `const` по подразбиране, `let` при промяна; **`===`**, не `==`.
- Обект = **ключ: стойност**; методите използват **`this`**; правописна грешка в свойство създава ново свойство.
- Клас + `new` – много еднакви обекти.
- Текст от потребителя – **само с `textContent`**.
- `addEventListener(събитие, функция)` – подава се функцията, **не** резултатът ѝ; при формуляр – `submit` и `preventDefault()`.
- Динамично добавени елементи – **делегиране** с `event.target.closest(...)`.

## 16. Свързани уроци и упражнения

- [Урок 3. Работа с инструментите за разработчици](urok-03-instrumenti-za-razrabotchitsi.md) – т. 5 „Панел Console“, т. 6 „Панел Sources“ и Event Listeners.
- [Урок 4. Създаване на формуляри](urok-04-formulyari.md) – полетата и проверките, които тук обработваме с JavaScript.
- [Упражнение 7. „Задачите на класа“ с JavaScript](../../praktika/razdel-2/uprazhnenie-07-javascript.md) – практическото упражнение към урока.
- [JS конзола](../../interaktivni/razdel-2/js-konzola.html){: target="_blank" } – интерактивни мисии.
- [MDN: Научи JavaScript](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting) – уроци за начинаещи (на английски).

---

*Урокът е разработен по материалите „Увод в JavaScript. Работа с обекти и събития“ от курса на [ИТ Кариера](https://it-kariera.mon.bg/e-learning/), разпространявани под лиценз [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.bg), като е допълнен и преработен.*

<script>
(function () {
  // Изпълним пример: <div class="jsrun" [data-html="…"]></div> веднага след блок с код.
  // Кодът се изпълнява в отделна рамка с sandbox="allow-scripts allow-forms" (без достъп до учебника);
  // console.log, грешките и alert се връщат тук чрез postMessage.
  var RUNNER = "<scr" + "ipt>(function(){" +
    "function f(v,d){d=d||0;var t=typeof v;" +
    "if(v===null)return'null';if(t==='undefined')return'undefined';" +
    "if(t==='string')return d?JSON.stringify(v):v;if(t==='number'||t==='boolean')return String(v);" +
    "if(t==='function')return v.toString().slice(0,6)==='class '?'class '+(v.name||''):'ƒ '+(v.name||'')+'()';" +
    "if(v instanceof Element)return'<'+v.tagName.toLowerCase()+(v.id?'#'+v.id:'')+'>';" +
    "if(d>2)return Array.isArray(v)?'[…]':'{…}';" +
    "if(Array.isArray(v))return'['+v.map(function(x){return f(x,d+1)}).join(', ')+']';" +
    "var c=v.constructor&&v.constructor!==Object?v.constructor.name+' ':'';var k=Object.keys(v);" +
    "return c+'{'+k.map(function(x){return x+': '+f(v[x],d+1)}).join(', ')+'}'}" +
    "function s(tp,a){parent.postMessage({jsrun:1,tp:tp,t:[].map.call(a,function(x){return f(x)}).join(' ')},'*')}" +
    "['log','info','warn','error'].forEach(function(m){console[m]=function(){s(m==='warn'?'preduprezhdenie':m==='error'?'greshka':'log',arguments)}});" +
    "console.table=function(x){s('log',[x])};" +
    "window.alert=function(x){s('sabitie',['[alert] '+x])};" +
    "window.onerror=function(m,u,l){s('greshka',['Uncaught '+String(m).replace(/^Uncaught /,'')]);return true};" +
    "})();<\/scr" + "ipt>";
  var n = 0;
  document.querySelectorAll(".jsrun").forEach(function (box) {
    var blk = box.previousElementSibling;
    while (blk && !blk.querySelector("pre code")) blk = blk.previousElementSibling;
    if (!blk) return;
    var code = blk.querySelector("pre code"), orig = code.innerHTML, id = "jsrun" + (++n);
    var html = box.getAttribute("data-html");
    box.innerHTML = '<div class="upr"><button type="button" class="run">▶ Изпълни</button>' +
      '<button type="button" class="red-kod" aria-pressed="false">✎ Промени кода</button>' +
      '<button type="button" class="vrani">↺ Върни</button><span class="bel">' +
      (html ? "Кодът работи с малката страница отдолу." : "Резултат от console.log") + '</span></div>' +
      (html ? '<iframe class="pregled" title="Страница за примера" sandbox="allow-scripts allow-forms"></iframe>' : "") +
      '<div class="izhod" role="log" aria-live="polite"></div>';
    var izh = box.querySelector(".izhod"), fr = box.querySelector("iframe");
    function red(tp, t) { var d = document.createElement("div"); d.className = "red " + tp; d.textContent = t; izh.appendChild(d); izh.scrollTop = izh.scrollHeight; }
    window.addEventListener("message", function (e) { if (fr && e.source === fr.contentWindow && e.data && "jsrun" in e.data) red(e.data.tp, e.data.t); });
    function run() {
      izh.innerHTML = "";
      var src = code.innerText.replace(/<\/script/gi, "<\\/script");
      var doc = '<!DOCTYPE html><html lang="bg"><head><meta charset="UTF-8"><style>body{font:15px/1.5 Arial,sans-serif;margin:10px;color:#1d2b36}.vazhno{font-weight:bold}.skrit{opacity:.35}</style>' +
        RUNNER + '</head><body>' + (html || "") + '<scr' + 'ipt>' + src + '\n<\/scr' + 'ipt></body></html>';
      var f = fr;
      if (!f) { f = document.createElement("iframe"); f.setAttribute("sandbox", "allow-scripts allow-forms"); f.style.display = "none"; f.title = "Изпълнение"; box.appendChild(f); fr = f; }
      f.srcdoc = doc;
      setTimeout(function () { if (!izh.children.length) red("sabitie", html ? "Засега няма изход в конзолата – работи със страницата горе." : "(няма изход)"); }, 700);
    }
    box.querySelector(".run").addEventListener("click", run);
    var rb = box.querySelector(".red-kod");
    rb.addEventListener("click", function () {
      var on = code.getAttribute("contenteditable") !== "true";
      code.setAttribute("contenteditable", on ? "true" : "false"); code.spellcheck = false;
      rb.setAttribute("aria-pressed", on); rb.textContent = on ? "✔ Готово" : "✎ Промени кода";
      if (on) code.focus();
    });
    box.querySelector(".vrani").addEventListener("click", function () { code.innerHTML = orig; izh.innerHTML = ""; if (html && fr) fr.srcdoc = '<!DOCTYPE html><html lang="bg"><head><meta charset="UTF-8"><style>body{font:15px/1.5 Arial,sans-serif;margin:10px}</style></head><body>' + html + '</body></html>'; });
    if (html && fr) fr.srcdoc = '<!DOCTYPE html><html lang="bg"><head><meta charset="UTF-8"><style>body{font:15px/1.5 Arial,sans-serif;margin:10px}</style></head><body>' + html + '</body></html>';
    code.addEventListener("keydown", function (e) { if (e.ctrlKey && e.key === "Enter") { e.preventDefault(); run(); } });
  });
})();
</script>
