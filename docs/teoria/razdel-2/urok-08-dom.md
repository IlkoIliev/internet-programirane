# Урок 8. Принципи на DOM. Манипулиране на DOM

**Раздел 2: Разработка на външен интерфейс (front-end) на уеб приложения**  
**Времетраене:** 2 учебни часа (90 минути)  
**Предварителни знания:** [Урок 7. Увод в JavaScript](urok-07-javascript-obekti-sabitiya.md) – променливи, обекти, масиви, събития; [Урок 3](urok-03-instrumenti-za-razrabotchitsi.md) – панелите Elements и Console.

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
</style>

## Какво ще научите

След урока ще можеш да:

- обясняваш какво е DOM и как се различава от HTML кода на страницата;
- различаваш видовете възли – документ, елементи, текстови възли и коментари – и се движиш между тях;
- намираш елементи по `id`, клас и CSS селектор и работиш с **колекции** от елементи;
- променяш текста и HTML съдържанието безопасно;
- четеш и променяш атрибути, свойства и `data-*` атрибути;
- променяш вида на елементите чрез CSS класове и стилове;
- създаваш, вмъкваш, местиш, копираш и премахваш елементи;
- изграждаш част от страницата от масив с данни и я обновяваш при събитие.

| Тема | Ниво в урока |
|---|---|
| DOM като дърво от обекти; DOM и HTML кодът | **основно умение**, т. 1 |
| `children`, `parentElement`, `nextElementSibling` | **основно умение**, т. 2.2 |
| Видове възли, `childNodes`, `closest` | начално запознаване, т. 2.1–2.2 |
| `getElementById`, `querySelector`, `querySelectorAll`; колекции | **основно умение**, т. 3.1–3.3 |
| Живи и статични колекции | начално запознаване, т. 3.4 |
| `textContent` и `innerHTML` | **основно умение**, т. 4 |
| Атрибути, свойства, `data-*` | **основно умение**, т. 5 |
| `classList`, `style` | **основно умение**, т. 6 |
| `getComputedStyle` | начално запознаване, т. 6 |
| `createElement`, `append`, `prepend`, `remove`, `replaceChildren` | **основно умение**, т. 7.1–7.3 |
| `before`/`after`, `replaceWith`, `removeChild` | начално запознаване, т. 7.1–7.3 |
| `cloneNode`, `insertBefore`, `DocumentFragment` | начално запознаване, т. 7.4–7.5 |
| Страница от данни | **основно умение**, т. 8 |

**Основните умения** ще използваш в упражнението и във всяка следваща тема. Темите за **начално запознаване** е достатъчно да разпознаваш и да прилагаш по образеца от урока.

!!! tip "Как се работи с примерите в урока"
    Под примерите има бутон **▶ Изпълни**. Кодът се изпълнява върху малката страница под него, а резултатът от `console.log` се показва най-отдолу. С **✎ Промени кода** можеш да пишеш направо в примера, а с **↺ Върни** – да възстановиш оригинала. Елементите се показват като `<li.nov>` – таг, `#id` и `.клас`.

## 1. Какво е DOM?

### 1.1. Вече си използвал DOM

В [Урок 7, т. 8](urok-07-javascript-obekti-sabitiya.md#8) бутонът сменяше цвета на кутия с код като този. Какво всъщност съдържа променливата `buton`?

```js
const buton = document.querySelector("#smeni");
console.log(buton);
console.log(typeof buton);
console.log(buton.textContent, buton.id, buton.parentElement);
```

<div class="jsrun" data-html="&lt;p id=&quot;kutiya&quot;&gt;Цветна кутия&lt;/p&gt;&lt;button type=&quot;button&quot; id=&quot;smeni&quot;&gt;Смени цвета&lt;/button&gt;"></div>

`buton` не е текстът `<button id="smeni">` от HTML файла, а **обект**: той има свойства (`textContent`, `id`) и връзки към други обекти (`parentElement`). Всички тези обекти заедно са DOM.

### 1.2. DOM и HTML кодът

**DOM** (Document Object Model) е представянето на заредената страница като **дърво от обекти**. Браузърът прочита HTML кода и изгражда от него дървото. После по DOM и CSS правилата изчислява как да изглежда страницата и я **изрисува** на екрана – това е отделна стъпка. JavaScript чете и променя DOM, а браузърът изрисува страницата отново.

| | HTML кодът | DOM |
|---|---|---|
| Какво е | Текст във файл | Обекти в паметта на браузъра |
| Кой го създава | Програмистът | Браузърът, от HTML кода |
| Променя ли се | Не, докато не редактираш файла | Да – от JavaScript и от браузъра |
| Къде се вижда | **View page source** (Ctrl + U) | **DevTools → Elements** |

DOM не е копие едно към едно на HTML кода. Браузърът **поправя** кода, докато изгражда дървото. Например в таблица без `<tbody>` го добавя сам:

```js
const tablitsa = document.querySelector("#tablitsa");
console.log(tablitsa.outerHTML);
```

<div class="jsrun" data-html="&lt;table id=&quot;tablitsa&quot;&gt;&lt;tr&gt;&lt;td&gt;Понеделник&lt;/td&gt;&lt;td&gt;Математика&lt;/td&gt;&lt;/tr&gt;&lt;tr&gt;&lt;td&gt;Вторник&lt;/td&gt;&lt;td&gt;Информатика&lt;/td&gt;&lt;/tr&gt;&lt;/table&gt;"></div>

В HTML кода няма `<tbody>`, но в DOM го има. Затова селекторът `#tablitsa > tr` не намира нищо, а `#tablitsa tr` намира редовете.

!!! note "Elements показва DOM"
    Когато JavaScript промени страницата, **Elements** показва промяната веднага, а **View page source** – не. Ако търсиш елемент, създаден от JavaScript, гледай в Elements.

## 2. Възли и дърво

### 2.1. Видове възли

Всичко в дървото е **възел** (node). Важните видове са четири:

| Възел | `nodeType` | `nodeName` | Пример |
|---|---|---|---|
| Документ | 9 | `#document` | `document` – коренът на дървото |
| Елемент | 1 | `H1`, `P`, `LI` | `<h1>…</h1>` |
| Текстов възел | 3 | `#text` | текстът вътре в `<h1>` |
| Коментар | 8 | `#comment` | `<!-- … -->` |

Атрибутите (`id`, `class`, `href`) не са деца в дървото – те са **свойства** на елемента.

Вземи HTML кода от слайдовете към темата:

```html
<div id="container">
    <h1>Заглавие на страница</h1>
    <p class="description">Това е примерен абзац.</p>
    <ul class="list">
        <li>Елемент 1</li>
        <li>Елемент 2</li>
    </ul>
    <!-- Това е коментар -->
</div>
```

Колко деца има `#container`? Зависи кого броиш:

```js
const container = document.querySelector("#container");
console.log("childNodes:", container.childNodes.length);
console.log("children:", container.children.length);
console.log([...container.childNodes].map(n => n.nodeName).join(", "));
```

<div class="jsrun" data-html="&lt;div id=&quot;container&quot;&gt;&#10;    &lt;h1&gt;Заглавие на страница&lt;/h1&gt;&#10;    &lt;p class=&quot;description&quot;&gt;Това е примерен абзац.&lt;/p&gt;&#10;    &lt;ul class=&quot;list&quot;&gt;&#10;        &lt;li&gt;Елемент 1&lt;/li&gt;&#10;        &lt;li&gt;Елемент 2&lt;/li&gt;&#10;    &lt;/ul&gt;&#10;    &lt;!-- Това е коментар --&gt;&#10;&lt;/div&gt;" data-h="190"></div>

`children` съдържа само **елементите** – 3. `childNodes` съдържа **всички** възли – 9: освен трите елемента и коментара има и **текстови възли** с интервалите и новите редове между таговете. Те не се виждат на екрана и Elements ги скрива, но са част от дървото.

```js
const h1 = document.querySelector("h1");
console.log(document.nodeType, h1.nodeType, h1.firstChild.nodeType);
const komentar = [...document.querySelector("#container").childNodes].find(n => n.nodeType === 8);
console.log(komentar.nodeType, komentar.nodeValue);
```

<div class="jsrun" data-html="&lt;div id=&quot;container&quot;&gt;&#10;    &lt;h1&gt;Заглавие на страница&lt;/h1&gt;&#10;    &lt;p class=&quot;description&quot;&gt;Това е примерен абзац.&lt;/p&gt;&#10;    &lt;ul class=&quot;list&quot;&gt;&#10;        &lt;li&gt;Елемент 1&lt;/li&gt;&#10;        &lt;li&gt;Елемент 2&lt;/li&gt;&#10;    &lt;/ul&gt;&#10;    &lt;!-- Това е коментар --&gt;&#10;&lt;/div&gt;" data-h="190"></div>

### 2.2. Движение в дървото

| Към | Само елементи | Всички възли |
|---|---|---|
| Родителя | `parentElement` | `parentNode` |
| Децата | `children` | `childNodes` |
| Първото / последното дете | `firstElementChild` / `lastElementChild` | `firstChild` / `lastChild` |
| Съседа отдясно / отляво | `nextElementSibling` / `previousElementSibling` | `nextSibling` / `previousSibling` |
| Най-близкия предшественик по селектор | `closest("селектор")` | – |

Почти винаги ти трябват **елементите** – лявата колона. Дясната колона връща и празните текстови възли:

```js
const container = document.querySelector("#container");
console.log(container.firstChild);          // празен текстов възел
console.log(container.firstElementChild);   // <h1>

const li = document.querySelector("li");
console.log(li.parentElement);              // <ul.list>
console.log(li.nextElementSibling.textContent);
console.log(li.previousElementSibling);     // null – първото <li> няма ляв съсед
console.log(li.closest("#container"));      // търси нагоре по дървото
```

<div class="jsrun" data-html="&lt;div id=&quot;container&quot;&gt;&#10;    &lt;h1&gt;Заглавие на страница&lt;/h1&gt;&#10;    &lt;p class=&quot;description&quot;&gt;Това е примерен абзац.&lt;/p&gt;&#10;    &lt;ul class=&quot;list&quot;&gt;&#10;        &lt;li&gt;Елемент 1&lt;/li&gt;&#10;        &lt;li&gt;Елемент 2&lt;/li&gt;&#10;    &lt;/ul&gt;&#10;    &lt;!-- Това е коментар --&gt;&#10;&lt;/div&gt;" data-h="190"></div>

`closest` започва от самия елемент и върви **нагоре** до намиране. Използва се при делегиране на събития ([Урок 7, т. 7.5](urok-07-javascript-obekti-sabitiya.md#75)).

## 3. Намиране на елементи

### 3.1. Един елемент

| Метод | Какво търси | Ако няма такъв |
|---|---|---|
| `document.getElementById("id")` | елемента с това `id` (без `#`) | `null` |
| `document.querySelector("селектор")` | **първия** елемент по CSS селектор | `null` |
| `елемент.querySelector("селектор")` | първия такъв **вътре** в елемента | `null` |

```js
const zaglavie = document.getElementById("zaglavie");
const parvi = document.querySelector(".novina");
const vrazka = document.querySelector("nav a[href^='https']");
console.log(zaglavie, parvi, vrazka);

const nyama = document.querySelector("#nyama");
console.log(nyama);                 // null
nyama.textContent = "текст";        // грешка
```

<div class="jsrun" data-html="&lt;h2 id=&quot;zaglavie&quot;&gt;Новини&lt;/h2&gt;&lt;p class=&quot;novina&quot;&gt;Първа новина&lt;/p&gt;&lt;p class=&quot;novina&quot;&gt;Втора новина&lt;/p&gt;&lt;nav&gt;&lt;a href=&quot;#&quot;&gt;Начало&lt;/a&gt; · &lt;a href=&quot;https://www.mon.bg&quot;&gt;МОН&lt;/a&gt;&lt;/nav&gt;"></div>

`getElementById` има само `document` – `елемент.getElementById` не съществува. За търсене вътре в елемент използвай `елемент.querySelector`.

Грешката `Cannot set properties of null` означава, че селекторът не е намерил елемент. Провери името, `#` и `.` и дали скриптът не се изпълнява преди HTML ([Урок 7, т. 2.2](urok-07-javascript-obekti-sabitiya.md#22)).

### 3.2. Много елементи – колекция

| Метод | Връща |
|---|---|
| `document.querySelectorAll("селектор")` | `NodeList` – **статичен** списък |
| `document.getElementsByClassName("клас")` | `HTMLCollection` – **жива** колекция |
| `document.getElementsByTagName("таг")` | `HTMLCollection` – **жива** колекция |

Колекцията **не е елемент**. Тя няма `textContent` или `style` – тези свойства са на всеки елемент вътре в нея. Следващият код е от стари учебни материали:

```js
const opisaniya = document.getElementsByClassName("description");
opisaniya.textContent = "Обновено";   // няма грешка, но и нищо не се променя
console.log(opisaniya);
console.log(opisaniya[0].textContent);
opisaniya.style.color = "blue";       // грешка: style е undefined
```

<div class="jsrun" data-html="&lt;p class=&quot;description&quot;&gt;Първо описание&lt;/p&gt;&lt;p class=&quot;description&quot;&gt;Второ описание&lt;/p&gt;&lt;p class=&quot;description&quot;&gt;Трето описание&lt;/p&gt;"></div>

Първото присвояване тихо създава ново свойство на колекцията – страницата не се променя, а конзолата не показва грешка. Второто спира с `Cannot set properties of undefined (setting 'color')`. Затова такава грешка е трудна за забелязване.

### 3.3. Обхождане на колекция

Всеки елемент се променя поотделно – с цикъл:

```js
const opisaniya = document.querySelectorAll(".description");
opisaniya.forEach((p, i) => {
  p.textContent = `Описание ${i + 1} е обновено`;
  p.classList.add("sin");
});

for (const p of opisaniya) {
  console.log(p.textContent);
}
```

<div class="jsrun" data-html="&lt;p class=&quot;description&quot;&gt;Първо описание&lt;/p&gt;&lt;p class=&quot;description&quot;&gt;Второ описание&lt;/p&gt;&lt;p class=&quot;description&quot;&gt;Трето описание&lt;/p&gt;"></div>

`NodeList` има `forEach`, а `HTMLCollection` – няма. С `for…of` се обхождат и двете. Ако ти трябват методите на масив (`filter`, `map`), превърни колекцията в масив: `Array.from(kolektsiya)` или `[...kolektsiya]`.

### 3.4. Живи и статични колекции

*Ниво: начално запознаване.*

**Живата** колекция (`HTMLCollection`, както и `children` и `childNodes`) се обновява сама, щом дървото се промени. **Статичният** списък от `querySelectorAll` е снимка в момента на извикването.

```js
const ziva = document.getElementsByClassName("description");
const statichna = document.querySelectorAll(".description");
console.log(ziva.length, statichna.length);

const nov = document.createElement("p");
nov.className = "description";
nov.textContent = "Нов абзац";
document.body.append(nov);

console.log(ziva.length, statichna.length);
```

<div class="jsrun" data-html="&lt;p class=&quot;description&quot;&gt;Първо описание&lt;/p&gt;&lt;p class=&quot;description&quot;&gt;Второ описание&lt;/p&gt;&lt;p class=&quot;description&quot;&gt;Трето описание&lt;/p&gt;"></div>

Обикновено разликата не пречи, но в цикъл, който **маха** елемента от колекцията, пропуска елементи:

```js
const novi = document.getElementsByClassName("nov");
for (let i = 0; i < novi.length; i++) {
  novi[i].classList.remove("nov");
}
console.log("С клас nov останаха:", document.querySelectorAll(".nov").length);
```

<div class="jsrun" data-html="&lt;ul id=&quot;novini&quot;&gt;&lt;li class=&quot;nov&quot;&gt;Нов график за консултации&lt;/li&gt;&lt;li class=&quot;nov&quot;&gt;Екскурзия до Рила&lt;/li&gt;&lt;li class=&quot;nov&quot;&gt;Турнир по шах&lt;/li&gt;&lt;li class=&quot;nov&quot;&gt;Ден на отворените врати&lt;/li&gt;&lt;/ul&gt;" data-h="160"></div>

Щом първият елемент загуби класа, той изчезва от живата колекция и вторият става първи – а цикълът вече е на индекс 1. Остават 2 от 4. С `querySelectorAll` проблемът изчезва.

## 4. Съдържание на елемент

| Свойство | Чете | Записва |
|---|---|---|
| `textContent` | целия текст, включително на скритите елементи | **текст** – етикетите се показват буквално |
| `innerHTML` | HTML кода вътре в елемента | **HTML** – етикетите се тълкуват |
| `innerText` | текста, който се **вижда** на екрана | текст |

```js
const p = document.querySelector("#tekst");
console.log("textContent:", p.textContent);
console.log("innerText:", p.innerText);
console.log("innerHTML:", p.innerHTML);

p.textContent = "<b>Удебелен?</b>";
console.log(p.innerHTML);
```

<div class="jsrun" data-html="&lt;p id=&quot;tekst&quot;&gt;Видим текст &lt;span style=&quot;display:none&quot;&gt;и скрит текст&lt;/span&gt;&lt;/p&gt;"></div>

Правилото от [Урок 7](urok-07-javascript-obekti-sabitiya.md#62) остава: **текст от потребителя или от данни – само с `textContent`**. `innerHTML` тълкува низа като HTML и може да изпълни вмъкнат код.

`innerHTML` има и друг проблем. `element.innerHTML += "…"` не добавя към съществуващото, а **пресъздава** цялото съдържание. Старите елементи изчезват заедно с обработчиците на събития:

```js
const kutiya = document.querySelector("#kutiya");
const buton = kutiya.querySelector("button");
let broy = 0;
buton.addEventListener("click", () => { broy++; console.log("Натиснат", broy); });

buton.click();
kutiya.innerHTML += "<p>Добавен абзац</p>";
kutiya.querySelector("button").click();     // нищо не се извежда
console.log("Същият бутон ли е?", buton === kutiya.querySelector("button"));
```

<div class="jsrun" data-html="&lt;div id=&quot;kutiya&quot;&gt;&lt;button type=&quot;button&quot;&gt;Натисни&lt;/button&gt;&lt;/div&gt;"></div>

За добавяне на елемент използвай `createElement` и `append` (т. 7).

## 5. Атрибути, свойства и `data-*`

### 5.1. Методите за атрибути

| Метод | Действие |
|---|---|
| `getAttribute("име")` | връща стойността или `null` |
| `setAttribute("име", "стойност")` | задава или сменя |
| `removeAttribute("име")` | премахва |
| `hasAttribute("име")` | `true` / `false` |
| `toggleAttribute("име")` | добавя или маха атрибут без стойност (`hidden`, `disabled`) |

```js
const vrazka = document.querySelector("#vrazka");
console.log(vrazka.getAttribute("href"), vrazka.getAttribute("target"));

vrazka.setAttribute("href", "https://www.mon.bg");
vrazka.setAttribute("title", "Министерство на образованието и науката");
vrazka.removeAttribute("target");
console.log(vrazka.outerHTML);
```

<div class="jsrun" data-html="&lt;a id=&quot;vrazka&quot; href=&quot;https://example.com&quot; target=&quot;_blank&quot;&gt;Министерство на образованието&lt;/a&gt;"></div>

### 5.2. Атрибут или свойство?

**Атрибутът** е записан в етикета на елемента – в HTML кода или по-късно със `setAttribute`. **Свойството** е стойност на обекта в JavaScript. Повечето атрибути имат свойство със същото име: `vrazka.href`, `snimka.alt`, `pole.id`. Обикновено двете са свързани – промяната на едното променя и другото. Но не винаги. Атрибутът `value` на поле е **началната** стойност от HTML, а свойството `value` – текущата, написана от потребителя:

```js
const pole = document.querySelector("#ime");
pole.value = "Мария";                 // като че ли потребителят е написал „Мария“
console.log("атрибут:", pole.getAttribute("value"));
console.log("свойство:", pole.value);
```

<div class="jsrun" data-html="&lt;label for=&quot;ime&quot;&gt;Име:&lt;/label&gt; &lt;input id=&quot;ime&quot; value=&quot;Иван&quot;&gt;"></div>

Затова стойност от формуляр се чете с `pole.value`. Класовете също имат свое свойство – `className` и по-удобното `classList` (т. 6). `setAttribute("class", "…")` **заменя** всички класове.

### 5.3. `data-*` атрибути

Атрибутите, които започват с `data-`, са за **твоите** данни: идентификатор, категория, брой точки. Четат се и се записват чрез `dataset`, като тиретата в името стават главни букви:

```js
const karta = document.querySelector(".karta");
console.log(karta.dataset);
console.log(karta.dataset.id, karta.dataset.kategoriya, karta.dataset.imeNaAvtor);
console.log(typeof karta.dataset.id);

karta.dataset.haresvaniya = "3";          // създава data-haresvaniya="3"
console.log(karta.outerHTML);
```

<div class="jsrun" data-html="&lt;div class=&quot;karta&quot; data-id=&quot;7&quot; data-kategoriya=&quot;priroda&quot; data-ime-na-avtor=&quot;Мария Иванова&quot;&gt;Изгрев на Мусала&lt;/div&gt;"></div>

Стойностите на атрибутите винаги са **низове**. За сметки ги превърни в число: `Number(karta.dataset.id)`.

## 6. Вид на елемента: класове и стил

**`classList`** е препоръчителният начин: оформлението остава в CSS, а JavaScript само слага и маха класове.

| Метод | Действие |
|---|---|
| `classList.add("a")` | добавя клас |
| `classList.remove("a")` | маха клас |
| `classList.toggle("a")` | добавя, ако го няма; маха, ако го има |
| `classList.toggle("a", условие)` | добавя при `true`, маха при `false` |
| `classList.contains("a")` | `true` / `false` |

```js
const novini = document.querySelectorAll("#novini li");
novini[0].classList.add("izbrana");
novini[1].classList.toggle("nov");
novini.forEach((li, i) => li.classList.toggle("cheten", i % 2 === 1));
console.log(novini[0].classList.contains("izbrana"), novini[0].className);
```

<div class="jsrun" data-html="&lt;ul id=&quot;novini&quot;&gt;&lt;li class=&quot;nov&quot;&gt;Нов график за консултации&lt;/li&gt;&lt;li class=&quot;nov&quot;&gt;Екскурзия до Рила&lt;/li&gt;&lt;li class=&quot;nov&quot;&gt;Турнир по шах&lt;/li&gt;&lt;li class=&quot;nov&quot;&gt;Ден на отворените врати&lt;/li&gt;&lt;/ul&gt;" data-h="160"></div>

**`style`** задава **вграден** стил на елемента. Имената на свойствата са с главна буква вместо тире (`font-weight` → `fontWeight`). `style` чете само вградените стилове. Истинската стойност, получена от CSS, е в `getComputedStyle`:

```js
const h = document.querySelector("#novini li");
console.log("style.color:", JSON.stringify(h.style.color));     // "" – цветът е от CSS
console.log("изчислен:", getComputedStyle(h).color);

h.style.fontWeight = "bold";
h.style.backgroundColor = "#fff3c4";
console.log(h.outerHTML);
```

<div class="jsrun" data-html="&lt;ul id=&quot;novini&quot;&gt;&lt;li class=&quot;nov&quot;&gt;Нов график за консултации&lt;/li&gt;&lt;li class=&quot;nov&quot;&gt;Екскурзия до Рила&lt;/li&gt;&lt;li class=&quot;nov&quot;&gt;Турнир по шах&lt;/li&gt;&lt;li class=&quot;nov&quot;&gt;Ден на отворените врати&lt;/li&gt;&lt;/ul&gt;" data-h="160"></div>

Използвай `style` за единични стойности, които се изчисляват в кода (позиция, ширина в проценти). За всичко останало – клас.

## 7. Създаване, вмъкване и премахване

### 7.1. Създаване и вмъкване

`document.createElement("таг")` създава елемент **в паметта** – той още не е в страницата. Вмъква се с един от методите:

| Метод | Къде вмъква |
|---|---|
| `родител.append(...)` | в края на родителя |
| `родител.prepend(...)` | в началото на родителя |
| `елемент.before(...)` | преди елемента – като негов съсед |
| `елемент.after(...)` | след елемента |
| `родител.appendChild(възел)` | в края – по-старият метод |

```js
const spisak = document.querySelector("#predmeti");

const li = document.createElement("li");
li.textContent = "Информатика";
spisak.append(li);

const parvi = document.createElement("li");
parvi.textContent = "Български език";
spisak.prepend(parvi);

const zabelezhka = document.createElement("p");
zabelezhka.textContent = "Списъкът е обновен.";
spisak.after(zabelezhka);

console.log(spisak.children.length);
```

<div class="jsrun" data-html="&lt;ul id=&quot;predmeti&quot;&gt;&lt;li&gt;Математика&lt;/li&gt;&lt;li&gt;История&lt;/li&gt;&lt;/ul&gt;" data-h="160"></div>

`append` приема няколко възела и текст наведнъж: `karta.append(h3, p, "текст")`. `appendChild` приема само един възел и връща него.

### 7.2. Преместване

Всеки възел е само на **едно** място в дървото. Ако подадеш на `append` елемент, който вече е в страницата, той се **премества** – не се копира:

```js
const spisak = document.querySelector("#predmeti");
const matematika = spisak.firstElementChild;
spisak.append(matematika);
console.log([...spisak.children].map(li => li.textContent));
```

<div class="jsrun" data-html="&lt;ul id=&quot;predmeti&quot;&gt;&lt;li&gt;Математика&lt;/li&gt;&lt;li&gt;История&lt;/li&gt;&lt;/ul&gt;" data-h="160"></div>

### 7.3. Премахване и замяна

| Метод | Действие |
|---|---|
| `елемент.remove()` | премахва елемента |
| `родител.removeChild(дете)` | същото – по-старият начин |
| `елемент.replaceWith(нов)` | заменя елемента с нов на същото място |
| `родител.replaceChildren()` | премахва всички деца (изчиства) |

```js
document.querySelectorAll("#obyavi .staro").forEach(li => li.remove());

const p = document.querySelector("#zaglavie");
const h3 = document.createElement("h3");
h3.textContent = p.textContent;
p.replaceWith(h3);

console.log(document.querySelector("#obyavi").children.length);
```

<div class="jsrun" data-html="&lt;ul id=&quot;obyavi&quot;&gt;&lt;li&gt;Родителска среща – 12 декември&lt;/li&gt;&lt;li class=&quot;staro&quot;&gt;Контролна по математика – 10 октомври&lt;/li&gt;&lt;li&gt;Коледен концерт – 19 декември&lt;/li&gt;&lt;li class=&quot;staro&quot;&gt;Есенен крос – 3 октомври&lt;/li&gt;&lt;/ul&gt;&lt;p id=&quot;zaglavie&quot;&gt;Обяви на класа&lt;/p&gt;" data-h="170"></div>

### 7.4. Копиране и вмъкване на точно място

*Ниво: начално запознаване.*

`cloneNode(true)` копира елемента с цялото му съдържание; `cloneNode()` – само самия елемент, без текста и децата. Обработчиците на събития, добавени с `addEventListener`, **не** се копират. `insertBefore` вмъква преди конкретно дете:

```js
const obyavi = document.querySelector("#obyavi");
const parva = obyavi.firstElementChild;

const kopie = parva.cloneNode(true);
const prazno = parva.cloneNode();
console.log(kopie.outerHTML, prazno.outerHTML);

const nova = document.createElement("li");
nova.textContent = "Бал – 24 май";
obyavi.insertBefore(nova, obyavi.children[1]);
obyavi.append(kopie);
```

<div class="jsrun" data-html="&lt;ul id=&quot;obyavi&quot;&gt;&lt;li&gt;Родителска среща – 12 декември&lt;/li&gt;&lt;li class=&quot;staro&quot;&gt;Контролна по математика – 10 октомври&lt;/li&gt;&lt;li&gt;Коледен концерт – 19 декември&lt;/li&gt;&lt;li class=&quot;staro&quot;&gt;Есенен крос – 3 октомври&lt;/li&gt;&lt;/ul&gt;&lt;p id=&quot;zaglavie&quot;&gt;Обяви на класа&lt;/p&gt;" data-h="170"></div>

### 7.5. Много елементи наведнъж

*Ниво: начално запознаване.*

Когато създаваш много елементи, можеш първо да ги събереш в **`DocumentFragment`** – невидим контейнер – и да ги вмъкнеш с една операция. Самият фрагмент не остава в дървото:

```js
const fragment = document.createDocumentFragment();
for (const ime of ["Мария", "Иван", "Петър"]) {
  const li = document.createElement("li");
  li.textContent = ime;
  fragment.append(li);
}
document.querySelector("#predmeti").append(fragment);
console.log(fragment.childNodes.length);   // 0 – децата са преместени
```

<div class="jsrun" data-html="&lt;ul id=&quot;predmeti&quot;&gt;&lt;li&gt;Математика&lt;/li&gt;&lt;li&gt;История&lt;/li&gt;&lt;/ul&gt;" data-h="160"></div>

## 8. Страница от данни

В истинските приложения съдържанието идва от **данни** – масив от обекти, получен от сървър. Програмата има една функция, която **изгражда** нужната част от DOM по данните, и я извиква отново при всяка промяна.

```js
const snimki = [
  { id: 1, zaglavie: "Изгрев на Мусала", kategoriya: "priroda", emoji: "🏔️" },
  { id: 2, zaglavie: "Коледен концерт", kategoriya: "uchilishte", emoji: "🎄" },
  { id: 3, zaglavie: "Финал по волейбол", kategoriya: "sport", emoji: "🏐" },
  { id: 4, zaglavie: "Есенен поход", kategoriya: "priroda", emoji: "🍂" }
];
const galeriya = document.querySelector("#galeriya");
const izbrana = document.querySelector("#izbrana");

function pokazhi(kategoriya) {
  galeriya.replaceChildren();                       // 1. изчистване
  for (const s of snimki) {
    if (kategoriya !== "vsichki" && s.kategoriya !== kategoriya) continue;
    const karta = document.createElement("button"); // 2. нов елемент
    karta.type = "button";
    karta.className = "karta";
    karta.dataset.id = s.id;                        // данни в data-*
    karta.textContent = `${s.emoji} ${s.zaglavie}`; // текст – с textContent
    galeriya.append(karta);                         // 3. вмъкване
  }
}

document.querySelector("#filtri").addEventListener("click", e => {
  const b = e.target.closest("button[data-kategoriya]");
  if (b) pokazhi(b.dataset.kategoriya);
});
galeriya.addEventListener("click", e => {
  const karta = e.target.closest(".karta");
  if (!karta) return;
  const s = snimki.find(x => x.id === Number(karta.dataset.id));
  izbrana.textContent = `Избрана: ${s.zaglavie}`;
  galeriya.querySelectorAll(".karta").forEach(k => k.classList.toggle("aktivna", k === karta));
});

pokazhi("vsichki");
```

<div class="jsrun" data-html="&lt;div id=&quot;filtri&quot;&gt;&lt;button type=&quot;button&quot; data-kategoriya=&quot;vsichki&quot;&gt;Всички&lt;/button&gt;&lt;button type=&quot;button&quot; data-kategoriya=&quot;priroda&quot;&gt;Природа&lt;/button&gt;&lt;button type=&quot;button&quot; data-kategoriya=&quot;uchilishte&quot;&gt;Училище&lt;/button&gt;&lt;button type=&quot;button&quot; data-kategoriya=&quot;sport&quot;&gt;Спорт&lt;/button&gt;&lt;/div&gt;&lt;div id=&quot;galeriya&quot;&gt;&lt;/div&gt;&lt;p id=&quot;izbrana&quot;&gt;Избери снимка.&lt;/p&gt;" data-h="170"></div>

Шаблонът е винаги един и същ:

1. **Данни** – масив от обекти.
2. **Функция за изграждане** – изчиства мястото и за всеки обект създава елементи с `createElement`, `textContent` и `data-*`.
3. **Събития** – при щракване или избор функцията се извиква отново. Обработчиците са на родителя (делегиране), защото картите се създават наново.

Връзката между елемента и обекта е в `data-id`: от картата стигаш до данните с `find`.

## 9. Откриване на грешки при работа с DOM

| Симптом | Къде да погледнеш | Честа причина |
|---|---|---|
| `Cannot set properties of null` | Console – реда на грешката | Селекторът не намира нищо: липсва `#` или `.`, грешно име, скриптът е преди HTML |
| `… is not a function` (`.append`, `.addEventListener`) или `style` е `undefined` | `console.log(променливата)` | Работиш с **колекция**, а не с елемент |
| Нищо не се променя, няма грешка | `console.log(променливата)` | Присвояване на свойство на колекция (т. 3.2) |
| Цикълът обработва само половината елементи | Брой елементи преди и след цикъла | Жива колекция, която се променя в цикъла (т. 3.4) |
| Бутоните спират да работят след добавяне | **Elements → Event Listeners** | `innerHTML +=` е пресъздал елементите (т. 4) |
| Текст се появява удебелен или с етикети | Данните | `innerHTML` вместо `textContent` |
| Сборът е „0128“ вместо 20 | `typeof стойност` | Атрибутите са низове – липсва `Number(...)` |

Два инструмента в DevTools са особено полезни за DOM. Те се използват в Chrome; тук са описани по документацията на Chrome:

- Маркираният в **Elements** елемент е достъпен в **Console** като **`$0`**. Можеш да напишеш `$0.classList` или `$0.dataset`, без да търсиш елемента.
- Десен бутон върху елемент в Elements → **Break on → subtree modifications** спира кода в **Sources** точно на реда, който променя децата на елемента.

## 10. Интерактивна лаборатория

[**Отвори „DOM дърво на живо“**](../../interaktivni/razdel-2/dom-darvo.html){: target="_blank" } – пишеш JavaScript и виждаш как се променя дървото на страницата: всеки елемент, текстов възел и коментар. Новите възли светват в зелено, променените в оранжево, а премахнатите се изброяват. Осем мисии с автоматична проверка – от `childNodes` до страница, изградена от данни.

## 11. Обобщение

DOM е дървото от обекти, което браузърът изгражда от HTML кода и по което (заедно с CSS) изрисува страницата. То не е копие на кода – браузърът го поправя, а JavaScript го променя. В дървото има елементи, текстови възли (включително празните между таговете), коментари и документа като корен; за обхождане се използват свойствата за елементи – `children`, `parentElement`, `nextElementSibling`, `closest`. Един елемент се намира с `getElementById` или `querySelector` (при липса – `null`), а много – с `querySelectorAll`, който връща статичен списък, или с `getElementsBy…`, които връщат жива колекция. Колекцията не е елемент: всеки елемент се променя в цикъл. Текстът се сменя с `textContent`, а `innerHTML` тълкува HTML и при `+=` пресъздава елементите. Атрибутите се четат и сменят с `getAttribute`, `setAttribute` и `removeAttribute`; текущата стойност на поле е в свойството `value`, а собствените данни – в `data-*` чрез `dataset`, винаги като низове. Видът се сменя с `classList`, а `style` е за вградени стойности. Нови елементи се създават с `createElement`, вмъкват се с `append`, `prepend`, `before`, `after`, местят се със същите методи, копират се с `cloneNode(true)` и се премахват с `remove` или `replaceWith`. Динамичната страница следва модела данни → функция, която изгражда DOM → събитие, което я извиква отново.

## 12. Ключови понятия

| Понятие | Определение |
|---|---|
| **DOM** | Представянето на заредената страница като дърво от обекти, достъпно за JavaScript. |
| **Възел** | Всяка част от дървото: документ, елемент, текстов възел, коментар. |
| **Елемент** | Възел, създаден от HTML етикет (`nodeType` 1). |
| **Текстов възел** | Възел с текст (`nodeType` 3); включително празните между таговете. |
| **`children` / `childNodes`** | Децата-елементи / всички деца-възли. |
| **`closest()`** | Най-близкият елемент нагоре по дървото (включително самият), който отговаря на селектора. |
| **`querySelector` / `querySelectorAll`** | Първият елемент / всички елементи по CSS селектор. |
| **`NodeList` / `HTMLCollection`** | Колекции от възли; `querySelectorAll` връща статичен `NodeList`, `getElementsBy…` – жива `HTMLCollection`. |
| **Жива колекция** | Колекция, която се обновява сама при промяна на дървото. |
| **`textContent` / `innerHTML`** | Текстово съдържание / HTML съдържание (тълкува етикети). |
| **Атрибут / свойство** | Атрибутът е записан в етикета на елемента – в HTML кода или със `setAttribute`; свойството е стойност на обекта в JavaScript. Обикновено са свързани, но при поле атрибутът `value` е началната стойност, а свойството `value` – текущата. |
| **`dataset`** | Достъп до атрибутите `data-*`; стойностите са низове. |
| **`classList`** | Добавяне, махане, превключване и проверка на CSS класове. |
| **`createElement`** | Създава нов елемент в паметта. |
| **`append` / `prepend` / `before` / `after`** | Вмъкване в края / в началото / преди / след. |
| **`remove` / `replaceWith`** | Премахване / замяна на елемент. |
| **`cloneNode(true)`** | Копие на елемента с цялото му съдържание. |

## 13. Контролни въпроси

1. Каква е разликата между HTML кода на страницата и DOM? Къде в браузъра виждаш едното и другото?
2. Защо `#tablitsa > tr` не намира редовете на таблица, написана без `<tbody>`?
3. Какви видове възли има в DOM? Какъв е `nodeType` на елемент и на текстов възел?
4. Защо `container.childNodes.length` е по-голямо от `container.children.length`?
5. С кое свойство стигаш до следващия **елемент** след даден елемент? Какво връща `nextSibling`?
6. Какво връща `querySelector`, ако няма такъв елемент? Каква грешка ще видиш при `.textContent = …` върху резултата?
7. Защо `document.getElementsByClassName("x").textContent = "…"` не дава грешка, но и не променя нищо?
8. Каква е разликата между жива и статична колекция? Покажи цикъл, в който разликата има значение.
9. Кога използваш `textContent` и кога `innerHTML`? Какво става при `innerHTML += …`?
10. Каква е разликата между `pole.getAttribute("value")` и `pole.value`?
11. Как се чете атрибутът `data-ime-na-avtor`? Какъв тип е стойността?
12. Защо е по-добре да сменяш вида с `classList`, а не със `style`? Какво връща `element.style.color` за цвят, зададен в CSS?
13. Какво става, ако извикаш `append` за елемент, който вече е в страницата?
14. Каква е разликата между `cloneNode()` и `cloneNode(true)`? Копират ли се обработчиците на събития?
15. Опиши модела „страница от данни“ в три стъпки. Защо обработчиците се слагат на родителя?
16. Бутон спира да реагира, след като към родителя му е добавен абзац. Каква е вероятната причина и как ще я провериш в DevTools?

## 14. Домашна работа

1. **Дървото на една страница.** Отвори своя `index.html` от Упражнение 1. В Console изведи броя на елементите и на всички възли в `<body>`, после имената на децата-елементи на `<main>`. Обясни разликата между двете числа.
2. **Списък от масив.** Създай масив с поне шест предмета от програмата ти. Изгради от него таблица (`<table>`, `<tr>`, `<td>`) с номер и име на предмета само с `createElement`, `textContent` и `append`. Добави бутон „Подреди по азбучен ред“, който подрежда масива и изгражда таблицата наново.
3. **Харесвания.** Към примера от т. 8 добави бутон „♥“ във всяка карта. При щракване броят на харесванията се увеличава в обекта и в `data-haresvaniya` на картата, а текстът на бутона се обновява. Използвай делегиране.

## 15. Какво да запомните

- DOM е **дървото от обекти**, по което браузърът изрисува страницата; **Elements** показва DOM, **View source** – кода.
- Текстовите възли с интервали са част от дървото: за елементи използвай **`children`**, **`firstElementChild`**, **`nextElementSibling`**.
- `querySelector` → един елемент или **`null`**; `querySelectorAll` → **статичен** списък; `getElementsBy…` → **жива** колекция.
- **Колекцията не е елемент** – обхождай я с цикъл.
- Данни и текст от потребителя – **`textContent`**. `innerHTML +=` пресъздава елементите и губи обработчиците.
- Въведеното в поле – **`pole.value`**, не `getAttribute("value")`.
- `data-*` → **`dataset`**, стойностите са **низове**.
- Вид – **`classList`**; `style` е за вградени стойности.
- `createElement` → `textContent` → **`append`**; съществуващ елемент се **мести**; копие – **`cloneNode(true)`**; премахване – **`remove()`**.
- Динамична страница: **данни → функция, която изгражда DOM → събитие**.

## 16. Свързани уроци и упражнения

- [Урок 3. Работа с инструментите за разработчици](urok-03-instrumenti-za-razrabotchitsi.md) – панелите Elements, Console и Sources.
- [Урок 7. Увод в JavaScript. Работа с обекти и събития](urok-07-javascript-obekti-sabitiya.md) – обекти, масиви, събития и делегиране.
- [Упражнение 8. „Галерията на класа“](../../praktika/razdel-2/uprazhnenie-08-dom.md) – практическото упражнение към урока.
- [DOM дърво на живо](../../interaktivni/razdel-2/dom-darvo.html){: target="_blank" } – интерактивни мисии.
- [MDN: Работа с DOM](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/DOM_scripting) – урок за начинаещи (на английски).

---

*Урокът е разработен по материалите „Принципи на DOM. Манипулиране на DOM“ от курса на [ИТ Кариера](https://it-kariera.mon.bg/e-learning/), разпространявани под лиценз [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.bg), като е допълнен и преработен.*

<script>
(function () {
  // Изпълним пример: <div class="jsrun" [data-html="…"] [data-h="височина"]></div> веднага след блок с код.
  // Кодът се изпълнява в отделна рамка с sandbox="allow-scripts allow-forms" (без достъп до учебника);
  // console.log, грешките и alert се връщат тук чрез postMessage.
  var RUNNER = "<scr" + "ipt>(function(){" +
    "function f(v,d){d=d||0;var t=typeof v;" +
    "if(v===null)return'null';if(t==='undefined')return'undefined';" +
    "if(t==='string')return d?JSON.stringify(v):v;if(t==='number'||t==='boolean')return String(v);" +
    "if(t==='function')return v.toString().slice(0,6)==='class '?'class '+(v.name||''):'ƒ '+(v.name||'')+'()';" +
    "if(v instanceof Element)return'<'+v.tagName.toLowerCase()+(v.id?'#'+v.id:'')+(typeof v.className==='string'&&v.className.trim()?'.'+v.className.trim().split(/\\s+/).join('.'):'')+'>';" +
    "if(v instanceof Text)return'#text '+JSON.stringify(v.nodeValue);if(v instanceof Comment)return'<!--'+v.nodeValue+'-->';if(v===document)return'#document';" +
    "if(v instanceof NodeList||v instanceof HTMLCollection||v instanceof DOMTokenList){if(d>1)return v.constructor.name+'('+v.length+')';return v.constructor.name+' ('+v.length+') ['+[].map.call(v,function(x){return f(x,d+1)}).join(', ')+']'}" +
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
    var html = box.getAttribute("data-html"); var vis = box.getAttribute("data-h");
    box.innerHTML = '<div class="upr"><button type="button" class="run">▶ Изпълни</button>' +
      '<button type="button" class="red-kod" aria-pressed="false">✎ Промени кода</button>' +
      '<button type="button" class="vrani">↺ Върни</button><span class="bel">' +
      (html ? "Кодът работи с малката страница отдолу." : "Резултат от console.log") + '</span></div>' +
      (html ? '<iframe class="pregled" title="Страница за примера" sandbox="allow-scripts allow-forms"></iframe>' : "") +
      '<div class="izhod" role="log" aria-live="polite"></div>';
    var izh = box.querySelector(".izhod"), fr = box.querySelector("iframe"); if (fr && vis) fr.style.height = vis + "px";
    function red(tp, t) { var d = document.createElement("div"); d.className = "red " + tp; d.textContent = t; izh.appendChild(d); izh.scrollTop = izh.scrollHeight; }
    window.addEventListener("message", function (e) { if (fr && e.source === fr.contentWindow && e.data && "jsrun" in e.data) red(e.data.tp, e.data.t); });
    function run() {
      izh.innerHTML = "";
      var src = code.innerText.replace(/<\/script/gi, "<\\/script");
      var doc = '<!DOCTYPE html><html lang="bg"><head><meta charset="UTF-8"><style>body{font:15px/1.5 Arial,sans-serif;margin:10px;color:#1d2b36}.vazhno{font-weight:bold}.skrit{opacity:.35}.sin{color:#1f4fbf;font-weight:bold}.nov::after{content:" НОВО";color:#fff;background:#c0392b;font-size:11px;padding:1px 5px;border-radius:4px;margin-left:6px}.izbrana{outline:2px solid #ffb62e}.cheten{background:#eef4f8}.staro{color:#888}.karta{font:inherit;display:inline-block;border:2px solid #8aa9bb;border-radius:8px;padding:6px 10px;margin:3px;background:#fff;cursor:pointer}.karta.aktivna{border-color:#174967;background:#e3eef6}#filtri button{font:inherit;margin:0 4px 6px 0}table{border-collapse:collapse}td{border:1px solid #8aa9bb;padding:2px 8px}</style>' +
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
    box.querySelector(".vrani").addEventListener("click", function () { code.innerHTML = orig; izh.innerHTML = ""; if (html && fr) fr.srcdoc = '<!DOCTYPE html><html lang="bg"><head><meta charset="UTF-8"><style>body{font:15px/1.5 Arial,sans-serif;margin:10px}.sin{color:#1f4fbf;font-weight:bold}.nov::after{content:" НОВО";color:#fff;background:#c0392b;font-size:11px;padding:1px 5px;border-radius:4px;margin-left:6px}.izbrana{outline:2px solid #ffb62e}.cheten{background:#eef4f8}.staro{color:#888}.karta{font:inherit;display:inline-block;border:2px solid #8aa9bb;border-radius:8px;padding:6px 10px;margin:3px;background:#fff;cursor:pointer}.karta.aktivna{border-color:#174967;background:#e3eef6}#filtri button{font:inherit;margin:0 4px 6px 0}table{border-collapse:collapse}td{border:1px solid #8aa9bb;padding:2px 8px}</style></head><body>' + html + '</body></html>'; });
    if (html && fr) fr.srcdoc = '<!DOCTYPE html><html lang="bg"><head><meta charset="UTF-8"><style>body{font:15px/1.5 Arial,sans-serif;margin:10px}.sin{color:#1f4fbf;font-weight:bold}.nov::after{content:" НОВО";color:#fff;background:#c0392b;font-size:11px;padding:1px 5px;border-radius:4px;margin-left:6px}.izbrana{outline:2px solid #ffb62e}.cheten{background:#eef4f8}.staro{color:#888}.karta{font:inherit;display:inline-block;border:2px solid #8aa9bb;border-radius:8px;padding:6px 10px;margin:3px;background:#fff;cursor:pointer}.karta.aktivna{border-color:#174967;background:#e3eef6}#filtri button{font:inherit;margin:0 4px 6px 0}table{border-collapse:collapse}td{border:1px solid #8aa9bb;padding:2px 8px}</style></head><body>' + html + '</body></html>';
    code.addEventListener("keydown", function (e) { if (e.ctrlKey && e.key === "Enter") { e.preventDefault(); run(); } });
  });
})();
</script>
