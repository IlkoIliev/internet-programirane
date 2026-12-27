# Урок 2. Комуникация на БД в уеб приложение

**Раздел 3: Разработка на сървърна част (back-end) на уеб приложения**  
**Времетраене:** 2 учебни часа (90 минути)  
**Предварителни знания:** [Урок 1. Работа с MVC концепцията](urok-01-mvc.md) – контролер, действие, модел, изглед, формуляр с GET и POST; основни SQL заявки `SELECT` и `INSERT`, таблица, първичен ключ; C# – класове, `List<T>`, `using`.

## Какво ще научите

След урока ще можеш да:

- обясняваш защо уеб приложението пази данните в база данни, а не в паметта;
- създаваш база данни и таблица в **MS SQL Server LocalDB** със SQL скрипт;
- записваш **низ за връзка** в `appsettings.json` и го четеш от кода;
- работиш с основните класове на **ADO.NET** – `SqlConnection`, `SqlCommand`, `SqlDataReader`;
- четеш всички редове и един ред от таблица и ги превръщаш в обекти от модела;
- подаваш стойности на заявка с **параметри** (`@id`), а не чрез слепване на текст;
- добавяш ред с `INSERT` и получаваш номера, който му е дал сървърът;
- отделяш работата с базата в **хранилище** (*repository*) и го подаваш на контролера чрез **вграждане на зависимости**;
- разпознаваш най-честите грешки при работа с база данни и знаеш къде да търсиш причината.

| Тема | Ниво в урока |
|---|---|
| Защо база данни; таблица, ред, колона, първичен ключ | **основно умение**, т. 1 |
| ADO.NET и пакетът `Microsoft.Data.SqlClient` | **основно умение**, т. 2 |
| `DataSet` и `SqlDataAdapter` | начално запознаване, т. 2.3 |
| LocalDB, SQL скрипт, `NVARCHAR` и `N'…'`, `IDENTITY`, `CHECK` | **основно умение**, т. 3 |
| Низ за връзка в `appsettings.json` | **основно умение**, т. 4 |
| Хранилище и вграждане на зависимости (`AddScoped`) | **основно умение**, т. 5 |
| `SqlConnection`, `SqlCommand`, `SqlDataReader`, `using` | **основно умение**, т. 6 |
| Параметри в заявка | **основно умение**, т. 7 |
| `INSERT`, `ExecuteScalar`, `SCOPE_IDENTITY()` | **основно умение**, т. 8 |
| `ExecuteNonQuery`; пропуски в номерата на `IDENTITY` | начално запознаване, т. 8 |
| Грешки при работа с база данни | **основно умение**, т. 9 |

!!! info "Примерното приложение"
    Продължаваме приложението **„Училищни клубове“** от Урок 1. Там клубовете бяха в списък в паметта и изчезваха при всяко рестартиране. Сега ги преместваме в таблица в **MS SQL Server**. Кодът е проверен с .NET 10 и пакета `Microsoft.Data.SqlClient` 8.0.0. Снимките и съобщенията за грешки са от реално стартирано приложение, свързано с MS SQL Server 2025, и са отворени в браузъра Chromium. На училищните компютри работим с **LocalDB**, затова част от съобщенията при теб може да изглеждат малко различно – където е така, е отбелязано.

## 1. Защо база данни?

### 1.1. Проблемът от Урок 1

В Урок 1 клубовете бяха в `List<Klub>` в паметта на сървъра. Това има три недостатъка:

1. **Данните изчезват** при всяко спиране на приложението – при рестарт, при ново качване, при спиране на тока.
2. **Данните са само в едно приложение.** Друга програма – например справка за директора – не може да ги прочете.
3. **Търсенето в много данни се прави на ръка.** Всяко търсене обхожда целия списък с код, който пишем ние.

**Базата данни** решава трите проблема: съхранява данните на диска, позволява много програми да работят с тях едновременно и предоставя механизми за ефективно търсене и филтриране при големи количества данни – езика SQL и индексите. (При четири клуба списъкът в паметта е напълно достатъчно бърз – базата печели при хиляди и милиони редове.) Уеб приложението става **клиент** на сървъра за бази данни – както браузърът е клиент на уеб сървъра.

```text
Браузър  ──HTTP──▶  Уеб приложение (ASP.NET Core)  ──SQL──▶  Сървър за бази данни (MS SQL Server)
         ◀──HTML──                                 ◀─редове─
```

Това е трислойната архитектура от [Раздел 1, Урок 3](../razdel-1/urok-03-klient-sarvar-komunikatsia.md): представяне (браузърът), приложна логика (нашето MVC приложение) и данни (MS SQL Server).

### 1.2. Припомняне: релационна база данни

| Понятие | В „Училищни клубове“ |
|---|---|
| **Таблица** – данни за един вид обекти | `Klubove` |
| **Колона** – едно свойство, с тип | `Ime NVARCHAR(40)`, `Mesta INT` |
| **Ред** (запис) – един обект | клубът „Театър“ |
| **Първичен ключ** – колона, която различава редовете | `Id` |
| **SQL** – език за заявки към базата | `SELECT`, `INSERT`, `UPDATE`, `DELETE` |

Колоните на таблицата съвпадат със свойствата на класа `Klub` от Урок 1. Така един ред от таблицата става един обект `Klub` в C#.

## 2. ADO.NET и Microsoft.Data.SqlClient

### 2.1. Какво е ADO.NET

**ADO.NET** е наборът от класове в .NET за работа с бази данни. Приложението изпраща SQL заявки и получава резултатите **директно** – виждаш и пишеш всяка заявка. В Урок 3 ще видим **Entity Framework Core**, който пише заявките вместо теб. За да разбереш какво прави той, първо трябва да познаваш работата „на ръка“.

За MS SQL Server класовете са в пакета **`Microsoft.Data.SqlClient`**:

| Клас | Задача | Аналогия |
|---|---|---|
| `SqlConnection` | Връзката със сървъра и базата | телефонното обаждане |
| `SqlCommand` | Една SQL заявка, изпратена по връзката | изречението, което казваш |
| `SqlParameter` | Стойност, подадена на заявката отделно от текста ѝ | попълнено поле във формуляр |
| `SqlDataReader` | Резултатът от `SELECT`, четен ред по ред | диктуван списък – чуваш по един ред |

!!! warning "`Microsoft.Data.SqlClient`, не `System.Data.SqlClient`"
    В по-стари материали ще срещнеш `using System.Data.SqlClient;`. Това е старият пакет – Microsoft вече не го развива. Новите проекти използват `Microsoft.Data.SqlClient`. Имената на класовете са същите.

### 2.2. Инсталиране на пакета

=== "Visual Studio"

    1. Десен бутон върху проекта → **Manage NuGet Packages…**
    2. Раздел **Browse** → потърси `Microsoft.Data.SqlClient`.
    3. В падащото меню **Version** избери **8.0.0** → **Install**.
    4. Пак в **Browse** потърси `Microsoft.Bcl.Cryptography` → версия **10.0.16** → **Install** (виж карето по-долу).

=== "Команден ред"

    ```console
    dotnet add package Microsoft.Data.SqlClient --version 8.0.0
    dotnet add package Microsoft.Bcl.Cryptography --version 10.0.16
    ```

Пакетите се записват в `UchilishtniKlubove.csproj`:

```xml
<ItemGroup>
  <PackageReference Include="Microsoft.Data.SqlClient" Version="8.0.0" />
  <!-- Поправената версия на пакет, който SqlClient 8.0.0 тегли в уязвима версия 10.0.15 -->
  <PackageReference Include="Microsoft.Bcl.Cryptography" Version="10.0.16" />
</ItemGroup>
```

!!! warning "Защо и вторият пакет"
    Пакетът `Microsoft.Data.SqlClient` 8.0.0 (най-новият към декември 2026 г.) използва други пакети – **зависимости**. Една от тях, `Microsoft.Bcl.Cryptography`, по подразбиране идва във версия 10.0.15, за която има известна сериозна уязвимост. Компилаторът предупреждава с жълто съобщение `NU1903`. Когато добавим изрично поправената версия 10.0.16, предупреждението изчезва. Провери сам:

    ```console
    dotnet list package --vulnerable --include-transitive
    ```

    Отговорът трябва да е „has no vulnerable packages“. **Жълтото предупреждение за уязвим пакет не се пренебрегва.** Когато излезе нова версия на `Microsoft.Data.SqlClient`, която сама тегли поправената зависимост, вторият ред няма да е нужен.

### 2.3. `DataSet` – другият начин

ADO.NET има и клас `DataSet`, който се пълни със `SqlDataAdapter` и пази цели таблици в паметта. Той е удобен в настолни приложения, където данните се редактират дълго преди запис. В уеб приложението всяка заявка е кратка: прочитаме нужните редове, превръщаме ги в обекти и затваряме връзката. Затова тук работим със `SqlDataReader`.

## 3. Базата данни

### 3.1. LocalDB

**SQL Server Express LocalDB** е лека версия на MS SQL Server за разработка. Тя се стартира сама, когато приложението се свърже с нея, и не изисква настройки. Името на сървъра е:

```text
(localdb)\MSSQLLocalDB
```

LocalDB се инсталира с работното натоварване **ASP.NET and web development** на Visual Studio. Ако я няма: **Visual Studio Installer → Modify → Individual components** → отметни **SQL Server Express LocalDB**.

### 3.2. Скриптът

!!! danger "Скриптът връща началното състояние"
    Скриптът **изтрива** таблицата `Klubove` с всички добавени клубове и я създава наново с четирите начални. Пусни го веднъж в началото. **Не го пускай отново**, когато проверяваш дали добавените клубове се пазят след рестартиране – иначе ще ги изтриеш сам. Пусни го отново само ако искаш да започнеш отначало.

Базата данни и таблицата се създават веднъж, със SQL скрипт. Във Visual Studio: **View → SQL Server Object Explorer** → разгъни **SQL Server → (localdb)\MSSQLLocalDB** → десен бутон → **New Query…** → постави скрипта → **Execute** (Ctrl+Shift+E).

```sql title="Database/uchilishtni-klubove.sql"
IF DB_ID(N'UchilishtniKlubove') IS NULL
    CREATE DATABASE UchilishtniKlubove;
GO

USE UchilishtniKlubove;
GO

DROP TABLE IF EXISTS Klubove;
GO

CREATE TABLE Klubove
(
    Id          INT           IDENTITY(1,1) PRIMARY KEY,   -- номерът се дава от сървъра
    Ime         NVARCHAR(40)  COLLATE Cyrillic_General_CI_AS NOT NULL,
    Kategoria   NVARCHAR(20)  COLLATE Cyrillic_General_CI_AS NOT NULL,
    Rakovoditel NVARCHAR(60)  COLLATE Cyrillic_General_CI_AS NOT NULL,
    Den         NVARCHAR(20)  COLLATE Cyrillic_General_CI_AS NOT NULL,
    Mesta       INT           NOT NULL CHECK (Mesta BETWEEN 1 AND 40),
    Zapisani    INT           NOT NULL DEFAULT 0,
    CHECK (Zapisani BETWEEN 0 AND Mesta)
);
GO

-- N пред текста = Unicode (NVARCHAR). Без него кирилицата може да се запише като „?????“.
INSERT INTO Klubove (Ime, Kategoria, Rakovoditel, Den, Mesta, Zapisani) VALUES
    (N'Астрономия', N'Наука',      N'г-жа Петрова',  N'четвъртък',  16, 11),
    (N'Роботика',   N'Технологии', N'г-н Стоянов',   N'понеделник', 12, 12),
    (N'Театър',     N'Изкуство',   N'г-жа Николова', N'петък',      25, 17),
    (N'Шахмат',     N'Спорт',      N'г-жа Василева', N'сряда',      14,  6);
GO

SELECT * FROM Klubove;
```

Резултатът от последния `SELECT`:

```text
Id  Ime         Kategoria   Rakovoditel    Den         Mesta  Zapisani
--  ----------  ----------  -------------  ----------  -----  --------
1   Астрономия  Наука       г-жа Петрова   четвъртък   16     11
2   Роботика    Технологии  г-н Стоянов    понеделник  12     12
3   Театър      Изкуство    г-жа Николова  петък       25     17
4   Шахмат      Спорт       г-жа Василева  сряда       14     6
```

| Запис | Значение |
|---|---|
| `GO` | Край на една група команди. Използва се в редактора и в `sqlcmd`, не е част от SQL. |
| `NVARCHAR(40)` | Текст до 40 знака в **Unicode** – кирилицата се пази правилно. |
| `COLLATE Cyrillic_General_CI_AS` | **Подредба** (*collation*) – правилата за сравняване и сортиране на текста: кирилица, **без** значение на главни и малки букви (`CI`), **със** значение на ударенията (`AS`). Задаваме я изрично, за да работи еднакво на всеки компютър. |
| `N'Театър'` | Текстова стойност в Unicode. Проверихме: на сървър с латинска подредба (*collation*) `'Театър'` без `N` се записа като `??????`. |
| `IDENTITY(1,1)` | Сървърът дава номерата сам: 1, 2, 3… Приложението **не** задава `Id`. |
| `CHECK (Mesta BETWEEN 1 AND 40)` | Правило в самата база. Дори приложението да пропусне проверката, сървърът отказва невалиден ред. |
| `DEFAULT 0` | Стойност, ако при `INSERT` колоната не е посочена. |

Обърни внимание: правилото за местата вече е на **две** места – `[Range(1, 40)]` в модела и `CHECK` в базата. Моделът дава разбираемо съобщение на потребителя; базата пази данните от всяка програма, която пише в нея.

Същото важи за **дължините**. Колоните са `NVARCHAR(40)`, `(20)`, `(60)`, `(20)`, затова моделът `Klub` получава съответните `[StringLength]`:

```csharp title="Models/Klub.cs (добавеното спрямо Урок 1)"
[Required(ErrorMessage = "Въведи ръководител.")]
[StringLength(60, ErrorMessage = "Ръководителят може да е до 60 знака.")]
[Display(Name = "Ръководител")]
public string Rakovoditel { get; set; } = "";

[Required(ErrorMessage = "Въведи ден.")]
[StringLength(20, ErrorMessage = "Денят може да е до 20 знака.")]
[Display(Name = "Ден")]
public string Den { get; set; } = "";
```

Проверихме какво става без тях: ръководител с 61 знака минава проверката на модела, но сървърът отказва записа с `SqlException: String or binary data would be truncated in table 'UchilishtniKlubove.dbo.Klubove', column 'Rakovoditel'.` и потребителят вижда грешка 500. **Ограниченията в модела трябва да съвпадат с колоните в базата.**

## 4. Низът за връзка

### 4.1. В `appsettings.json`

**Низът за връзка** (*connection string*) казва на приложението **къде** е базата и **как** да влезе в нея. Записва се в `appsettings.json`, а не в кода – така може да се смени, без да се прекомпилира:

```json title="appsettings.json"
{
  "ConnectionStrings": {
    "UchilishtniKlubove": "Server=(localdb)\\MSSQLLocalDB;Database=UchilishtniKlubove;Trusted_Connection=True;TrustServerCertificate=True"
  },
  "Logging": {
    "LogLevel": {
      "Default": "Information",
      "Microsoft.AspNetCore": "Warning"
    }
  },
  "AllowedHosts": "*"
}
```

| Част | Значение |
|---|---|
| `Server=(localdb)\\MSSQLLocalDB` | Сървърът. В JSON обратната наклонена черта се пише **двойно** – `\\` означава един знак `\`. |
| `Database=UchilishtniKlubove` | Базата данни на сървъра. |
| `Trusted_Connection=True` | Влизане с потребителя на Windows – без парола в низа. |
| `TrustServerCertificate=True` | Приема сертификата на сървъра без проверка. Удобно за LocalDB на твоя компютър; в реален сървър сертификатът се проверява. |

!!! warning "Пароли не се пишат в хранилище с код"
    Ако сървърът изисква потребител и парола (`User Id=…;Password=…`), низът **не** се качва в GitHub. В .NET за това има *User Secrets* и променливи на средата. За LocalDB с `Trusted_Connection` парола няма и проблемът не възниква.

### 4.2. Четене от кода

```csharp
string? connectionString = configuration.GetConnectionString("UchilishtniKlubove");
```

`GetConnectionString("Име")` търси в секцията `ConnectionStrings`. Ако име с такъв ключ няма, връща **`null`** – без грешка. Затова в нашето хранилище проверяваме веднага и даваме ясно съобщение (т. 5.1).

## 5. Хранилище и вграждане на зависимости

### 5.1. Хранилището

Целият код за базата е в един клас – **хранилище** (*repository*). Той има **същите методи**, каквито имаше статичният клас `KluboveDanni` от Урок 1:

```csharp title="Data/KluboveRepository.cs (начало)"
using Microsoft.Data.SqlClient;
using UchilishtniKlubove.Models;

namespace UchilishtniKlubove.Data;

public class KluboveRepository
{
    private readonly string connectionString;

    public KluboveRepository(IConfiguration configuration)
    {
        connectionString = configuration.GetConnectionString("UchilishtniKlubove")
            ?? throw new InvalidOperationException("Липсва низ за връзка „UchilishtniKlubove“ в appsettings.json.");
    }

    public List<Klub> VsichkiKlubove() { … }   // т. 6
    public Klub? NamiPoId(int id) { … }       // т. 7
    public void Dobavi(Klub klub) { … }       // т. 8
}
```

Операторът `??` означава „ако отляво е `null`, изпълни дясното“. Така грешка в името на ключа се вижда веднага, с ясно съобщение на български.

Хранилището е част от **модела** в MVC: то знае как се пазят данните. Контролерът не знае за SQL, а изгледите не знаят, че има база данни.

### 5.2. Вграждане на зависимости

Контролерът има нужда от хранилище – това е **зависимост**. Вместо контролерът сам да създава хранилището с `new`, го **получава** готово в конструктора:

```csharp title="Controllers/KluboveController.cs (промяната)"
public class KluboveController : Controller
{
    private readonly KluboveRepository repository;

    public KluboveController(KluboveRepository repository)
    {
        this.repository = repository;
    }

    public IActionResult Index()
    {
        List<Klub> klubove = repository.VsichkiKlubove();   // беше KluboveDanni.VsichkiKlubove()
        return View(klubove);
    }
    …
}
```

ASP.NET Core създава хранилището, когато създава контролера. За да знае как, хранилището се **регистрира** в `Program.cs`:

```csharp title="Program.cs (добавеното)"
using UchilishtniKlubove.Data;
…
builder.Services.AddScoped<KluboveRepository>();
```

`AddScoped` означава „по едно хранилище за всяка заявка“. Конструкторът на хранилището иска `IConfiguration` – него ASP.NET Core има готов и го подава сам. Този механизъм се нарича **вграждане на зависимости** (*dependency injection*).

Какво се промени спрямо Урок 1: **моделът** `Klub` – само двете `[StringLength]` от т. 3.2; **изгледите** – нищо; **контролерът** – конструктор и `repository.` вместо `KluboveDanni.`; **ново** – хранилището, низът за връзка и един ред в `Program.cs`. Това е обещаното в Урок 1: сменихме източника на данните, без да пипаме останалото.

## 6. Четене на всички редове

```csharp title="Data/KluboveRepository.cs – VsichkiKlubove"
public List<Klub> VsichkiKlubove()
{
    List<Klub> klubove = new List<Klub>();

    using SqlConnection connection = new SqlConnection(connectionString);
    using SqlCommand command = new SqlCommand(
        "SELECT Id, Ime, Kategoria, Rakovoditel, Den, Mesta, Zapisani FROM Klubove ORDER BY Id",
        connection);

    connection.Open();
    using SqlDataReader reader = command.ExecuteReader();
    while (reader.Read())                 // по един ред наведнъж
    {
        klubove.Add(ProchetiKlub(reader));
    }
    return klubove;
}                                         // тук using затваря reader, command и connection

// Превръща текущия ред от резултата в обект Klub
private static Klub ProchetiKlub(SqlDataReader reader)
{
    return new Klub
    {
        Id = reader.GetInt32(reader.GetOrdinal("Id")),
        Ime = reader.GetString(reader.GetOrdinal("Ime")),
        Kategoria = reader.GetString(reader.GetOrdinal("Kategoria")),
        Rakovoditel = reader.GetString(reader.GetOrdinal("Rakovoditel")),
        Den = reader.GetString(reader.GetOrdinal("Den")),
        Mesta = reader.GetInt32(reader.GetOrdinal("Mesta")),
        Zapisani = reader.GetInt32(reader.GetOrdinal("Zapisani"))
    };
}
```

| Стъпка | Какво става |
|---|---|
| `new SqlConnection(connectionString)` | Създава обекта за връзката – **още не е свързан**. |
| `new SqlCommand("SELECT …", connection)` | Подготвя заявката и казва по коя връзка да се изпрати. |
| `connection.Open()` | Свързва се със сървъра. Тук се появяват грешките в низа за връзка. |
| `command.ExecuteReader()` | Изпраща заявката и дава `SqlDataReader`. Тук се появяват грешките в SQL текста. |
| `while (reader.Read())` | `Read()` преминава на следващия ред и връща `true`; когато редовете свършат – `false`. Преди първото `Read()` читателят е **преди** първия ред. |
| `reader.GetOrdinal("Ime")` | Номерът на колоната с това име в резултата. |
| `reader.GetString(…)`, `reader.GetInt32(…)` | Стойността от текущия ред, превърната в C# тип. Типът трябва да съвпада с типа на колоната: `NVARCHAR` → `GetString`, `INT` → `GetInt32`. |
| `using` | Затваря обекта в края на метода, **дори при грешка**. Незатворени връзки се трупат и сървърът спира да приема нови. |

!!! tip "Изброявай колоните, не пиши `SELECT *`"
    `SELECT *` връща всички колони в реда, в който са в таблицата. Ако някой добави колона, резултатът се променя, без кодът да разбере. С изброени колони виждаш какво четеш, а грешно име се открива веднага (т. 9).

## 7. Един ред и параметри

```csharp title="Data/KluboveRepository.cs – NamiPoId"
public Klub? NamiPoId(int id)
{
    using SqlConnection connection = new SqlConnection(connectionString);
    using SqlCommand command = new SqlCommand(
        "SELECT Id, Ime, Kategoria, Rakovoditel, Den, Mesta, Zapisani FROM Klubove WHERE Id = @id",
        connection);
    command.Parameters.AddWithValue("@id", id);   // стойността се подава отделно от текста на заявката

    connection.Open();
    using SqlDataReader reader = command.ExecuteReader();
    if (reader.Read())
    {
        return ProchetiKlub(reader);
    }
    return null;                          // няма ред с такъв Id
}
```

`@id` в текста на заявката е **параметър** – място за стойност. Самата стойност се подава отделно с `Parameters.AddWithValue("@id", id)`. Сървърът получава две неща: текста на заявката и списък със стойности, и **никога не ги смесва**.

Защо не слепим текста, например `"… WHERE Id = " + id`?

- **Типовете са верни.** Сървърът получава число като число, текст като текст, дата като дата – без кавички и без грешки с формата.
- **Специалните знаци не пречат.** Име като `O'Neil` или `Клуб „Звезда“` се подава вярно, кавичките в него не развалят заявката.
- **Сигурност.** Стойност от потребителя никога не може да стане част от SQL командата. Защо това е важно, ще видиш в урока за уязвимостите в края на раздела.

**Правило:** всяка стойност, която идва отвън – от адреса, от формуляр, от потребителя – влиза в заявката **само като параметър**.

`if (reader.Read())` вместо `while`: очакваме най-много един ред. Ако няма ред, `Read()` връща `false` и методът връща `null` – контролерът го превръща в `NotFound()`, точно както в Урок 1.

!!! note "`AddWithValue` и `Add`"
    `AddWithValue` избира типа на параметъра по стойността на C#: `int` → `INT`, `string` → `NVARCHAR`. Това е достатъчно за нашите таблици. В по-големи проекти често се пише и типът изрично: `command.Parameters.Add("@id", SqlDbType.Int).Value = id;`.

## 8. Записване на нов ред

```csharp title="Data/KluboveRepository.cs – Dobavi"
public void Dobavi(Klub klub)
{
    using SqlConnection connection = new SqlConnection(connectionString);
    using SqlCommand command = new SqlCommand(
        "INSERT INTO Klubove (Ime, Kategoria, Rakovoditel, Den, Mesta, Zapisani) " +
        "VALUES (@ime, @kategoria, @rakovoditel, @den, @mesta, 0); " +
        "SELECT CAST(SCOPE_IDENTITY() AS INT);",
        connection);
    command.Parameters.AddWithValue("@ime", klub.Ime);
    command.Parameters.AddWithValue("@kategoria", klub.Kategoria);
    command.Parameters.AddWithValue("@rakovoditel", klub.Rakovoditel);
    command.Parameters.AddWithValue("@den", klub.Den);
    command.Parameters.AddWithValue("@mesta", klub.Mesta);

    connection.Open();
    klub.Id = (int)command.ExecuteScalar()!;  // новият номер, даден от сървъра
    klub.Zapisani = 0;                        // нов клуб започва без записани
}
```

- `INSERT` не посочва `Id` – номера дава сървърът (`IDENTITY`). `Zapisani` винаги е `0`, каквото и да е изпратено с формуляра (защитата от Урок 1, т. 8.2, вече е и в SQL).
- `SCOPE_IDENTITY()` връща последния номер, генериран от `IDENTITY` в **текущата връзка и текущия обхват** – тук това е номерът от нашия `INSERT`, защото двете команди са изпратени заедно в една заявка.
- Командите на `SqlCommand` се изпълняват по три начина:

| Метод | Връща | Кога |
|---|---|---|
| `ExecuteReader()` | `SqlDataReader` – редове | `SELECT` с много стойности |
| `ExecuteScalar()` | Една стойност – първата колона на първия ред | `SELECT COUNT(*)`, номерът след `INSERT` |
| `ExecuteNonQuery()` | Броя на засегнатите редове (`int`) | `INSERT`, `UPDATE`, `DELETE` без резултат |

Действието `Create` в контролера е същото като в Урок 1 – вика `repository.Dobavi(klub)`. Сега обаче клубът **остава**. Проверихме: добавихме „Фотография“, спряхме приложението и го стартирахме отново – клубът е в списъка:

![Списъкът след рестартиране на приложението – „Фотография“ е запазена в базата](../../images/razdel-3/urok-02-bd/sled-restart.png)

!!! note "Номерата не винаги са поред"
    При проверката „Фотография“ получи номер **6**, не 5. Преди това опит за запис със 50 места беше отказан от `CHECK`, но номер 5 вече беше „похарчен“. `IDENTITY` не връща номерата от неуспешни записи. Затова никога не разчитай, че номерата са без пропуски.

## 9. Грешки при работа с база данни

Всички грешки в таблицата са получени в „Училищни клубове“ с една умишлена промяна. При грешка в база данни **първият ред** на страницата с изключение казва причината, а в списъка под него търсиш **първия ред с името на твоя проект** – там е мястото в твоя код.

![Страница с изключение: грешно име на базата в низа за връзка](../../images/razdel-3/urok-02-bd/greshka-baza.png)

| Промяна | Съобщение | Къде | Причина и поправка |
|---|---|---|---|
| Грешно име на базата: `Database=UchilishtniKlubov` | `SqlException: Cannot open database "UchilishtniKlubov" requested by the login. The login failed.` | `connection.Open()` | Сравни името в низа с името в SQL Server Object Explorer. Следващият ред казва и с кой потребител е опитът (при LocalDB – твоят потребител на Windows). |
| Грешно име на сървъра | `SqlException: A network-related or instance-specific error occurred while establishing a connection to SQL Server. The server was not found or was not accessible.…` | `connection.Open()` | Провери `Server=`. Краят на съобщението (`provider: …, error: …`) зависи от вида на сървъра – при LocalDB е различен от показания тук. |
| Ключът в `appsettings.json` е друг | `InvalidOperationException: Липсва низ за връзка „UchilishtniKlubove“ в appsettings.json.` | конструкторът на хранилището | Името в `GetConnectionString` и ключът в `ConnectionStrings` трябва да съвпадат. Това е нашата собствена проверка от т. 5.1. |
| Хранилището не е регистрирано | `InvalidOperationException: Unable to resolve service for type 'UchilishtniKlubove.Data.KluboveRepository' while attempting to activate 'UchilishtniKlubove.Controllers.KluboveController'.` | преди действието | Липсва `builder.Services.AddScoped<KluboveRepository>();` в `Program.cs`. |
| Грешно име на таблица: `FROM Klubs` | `SqlException: Invalid object name 'Klubs'.` | `ExecuteReader()` | Името в SQL текста не съществува в базата. |
| Грешно име на колона: `SELECT Id, Name, …` | `SqlException: Invalid column name 'Name'.` | `ExecuteReader()` | Сравни със скрипта – колоната е `Ime`. |
| Синтактична грешка: `ORDER Id` | `SqlException: Incorrect syntax near 'Id'.` | `ExecuteReader()` | Съобщението сочи думата, **след** която е грешката – тук липсва `BY`. |
| Махнат ред `Parameters.AddWithValue("@id", id)` | `SqlException: Must declare the scalar variable "@id".` | `ExecuteReader()` | Заявката съдържа `@id`, но стойност не е подадена. |
| Стойността на параметъра е `null`, напр. `AddWithValue("@id", null)` или липсваща стойност от адреса | `SqlException: The parameterized query '(@id nvarchar(4000))SELECT …' expects the parameter '@id', which was not supplied.` | `ExecuteReader()` | За ADO.NET C# `null` означава „параметърът не е подаден“. Провери стойността, **преди** да извикаш хранилището – например празно търсене да води към всички клубове. (`null` в C#, `NULL` в SQL – в ADO.NET се пише `DBNull.Value` – и празният текст `""` са три различни неща.) |
| Ръководител с 61 знака, без `[StringLength(60)]` в модела | `SqlException: String or binary data would be truncated in table 'UchilishtniKlubove.dbo.Klubove', column 'Rakovoditel'. Truncated value: '…'.` | `ExecuteScalar()` | Стойността е по-дълга от колоната `NVARCHAR(60)`. Ограниченията в модела трябва да съвпадат с колоните (т. 3.2). |
| Махнат `connection.Open()` | `InvalidOperationException: ExecuteReader requires an open and available Connection. The connection's current state is closed.` | `ExecuteReader()` | Връзката трябва да е отворена преди заявката. |
| Махнато `if (reader.Read())` | `InvalidOperationException: Invalid attempt to read when no data is present.` | `ProchetiKlub` | Читателят е **преди** първия ред – първо `Read()`. |
| `GetString` за колоната `Id` | `InvalidCastException: Unable to cast object of type 'System.Int32' to type 'System.String'.` | `ProchetiKlub` | Методът `Get…` трябва да отговаря на типа на колоната. |
| `INSERT` със `Mesta = 50` (направо в SQL) | `The INSERT statement conflicted with the CHECK constraint "CK__Klubove__Mesta__…". The conflict occurred in database "UchilishtniKlubove", table "dbo.Klubove", column 'Mesta'.` | сървърът | Правилото `CHECK` спря невалиден ред. В приложението `[Range]` не допуска стойността до базата. |

![Страница с изключение: грешно име на колона в SELECT](../../images/razdel-3/urok-02-bd/greshka-kolona.png)

**Как да разсъждаваш при грешка с база данни:**

1. **`SqlException` или друго изключение?** `SqlException` показва проблем **при комуникацията със SQL Server или при изпълнението на SQL команда**: сървърът не е намерен, входът е отказан, заявката е грешна или нарушава правило на базата. `InvalidOperationException` и `InvalidCastException` идват **от твоя C# код** – редът на стъпките или типовете не са наред.
2. **На кой ред в твоя код?** Намери първия ред със `UchilishtniKlubove.` в списъка. `Open()` → проблем с връзката. `ExecuteReader()` → проблем в SQL текста или параметрите. `ProchetiKlub` → проблем при четенето на колоните.
3. **Опитай заявката отделно.** Копирай SQL текста в **New Query** в SQL Server Object Explorer и го изпълни там. Ако и там дава грешка – проблемът е в SQL, не в C#.

## 10. Интерактивна лаборатория

[**Отвори „Пътят на данните“**](../../interaktivni/razdel-3/patyat-na-dannite.html){: target="_blank" } – проследяваш стъпка по стъпка как ред от таблицата `Klubove` стига до страницата: низ за връзка → `Open()` → заявка → `ExecuteReader()` → `Read()` ред по ред → обект `Klub` → изглед. Преди всяка стъпка предвиждаш резултата. В мисиите ще срещнеш реалните грешки от т. 9.

## 11. Обобщение

Уеб приложението пази данните в **база данни**, за да не изчезват при рестарт и да са достъпни за много програми. С **ADO.NET** и пакета `Microsoft.Data.SqlClient` приложението изпраща SQL заявки към MS SQL Server: `SqlConnection` е връзката, `SqlCommand` е заявката, `SqlDataReader` чете резултата ред по ред. Базата и таблицата се създават със SQL скрипт в LocalDB; текстовите колони са `NVARCHAR`, а текстовите стойности в скрипта – с `N'…'`. **Низът за връзка** е в `appsettings.json` и се чете с `GetConnectionString`. Целият код за базата е в **хранилище** – клас със същите методи като `KluboveDanni` от Урок 1. Той се регистрира с `AddScoped` и контролерът го получава в конструктора си чрез **вграждане на зависимости**. Изгледите не се промениха, а моделът получи само ограничения за дължина, съответни на колоните. Всички стойности отвън влизат в заявката **като параметри** (`@id`). Нов ред се добавя с `INSERT`, а номерът му – `SCOPE_IDENTITY()` – се взема с `ExecuteScalar`. `using` затваря връзките дори при грешка. При грешка `SqlException` показва проблем с връзката, входа, SQL заявката или правилата на базата, а `InvalidOperationException` и `InvalidCastException` – с реда на стъпките или с типовете в твоя код. Ограниченията в модела трябва да съвпадат с колоните в базата.

## 12. Ключови понятия

| Понятие | Определение |
|---|---|
| **ADO.NET** | Класове в .NET за директна работа с бази данни чрез SQL заявки. |
| **`Microsoft.Data.SqlClient`** | Пакетът с класовете на ADO.NET за MS SQL Server. |
| **LocalDB** | Лека версия на MS SQL Server за разработка на собствения компютър. |
| **Низ за връзка** | Текст, който казва къде е базата и как да се влезе в нея. |
| **`SqlConnection`** | Връзката с базата; отваря се с `Open()`. |
| **`SqlCommand`** | Една SQL заявка, изпращана по връзка. |
| **`SqlDataReader`** | Чете резултата от `SELECT` ред по ред с `Read()`. |
| **Параметър** | Място за стойност в заявката (`@id`); стойността се подава отделно от текста. |
| **`ExecuteReader` / `ExecuteScalar` / `ExecuteNonQuery`** | Изпълняват заявка и връщат съответно редове / една стойност / броя засегнати редове. |
| **`IDENTITY`** | Колона, чиито стойности сървърът дава сам. |
| **`SCOPE_IDENTITY()`** | Последната стойност, генерирана от `IDENTITY` в текущата връзка и текущия обхват. |
| **Подредба (collation)** | Правилата, по които сървърът сравнява и сортира текст – напр. дали „ро“ и „РО“ са едно и също. |
| **`CHECK`** | Правило в таблицата, което сървърът проверява при всеки запис. |
| **Хранилище (repository)** | Клас, който съдържа целия код за достъп до данните. |
| **Вграждане на зависимости** | ASP.NET Core създава нужните обекти и ги подава в конструкторите. |
| **`AddScoped`** | Регистрира клас, от който се създава по един обект за всяка заявка. |
| **`using`** | Затваря обекта в края на блока, дори при грешка. |

## 13. Контролни въпроси

1. Кои три проблема на данните в паметта решава базата данни?
2. Кои са трите слоя в „Училищни клубове“ сега и коя програма е във всеки?
3. За какво служат `SqlConnection`, `SqlCommand` и `SqlDataReader`?
4. Защо използваме `Microsoft.Data.SqlClient`, а не `System.Data.SqlClient`?
5. Защо колоната `Ime` е `NVARCHAR`, а стойностите в скрипта са с `N'…'`?
6. Какво прави `IDENTITY(1,1)`? Защо `INSERT` не посочва `Id`?
7. Правилото за местата е и в модела (`[Range]`), и в базата (`CHECK`). Защо и на двете места?
8. Какво означава всяка част на низа `Server=(localdb)\\MSSQLLocalDB;Database=UchilishtniKlubove;Trusted_Connection=True;TrustServerCertificate=True`? Защо `\\`?
9. Какво връща `GetConnectionString`, ако ключът го няма? Как хранилището прави грешката видима?
10. Какво е вграждане на зависимости? Какво ще стане, ако махнеш `AddScoped<KluboveRepository>()`?
11. Кои файлове се промениха спрямо Урок 1 и кои не? Защо?
12. Опиши стъпките в `VsichkiKlubove` от създаването на връзката до `return`.
13. Къде е читателят преди първото `Read()`? Какво връща `Read()`, когато редовете свършат?
14. Защо `using` е важен при работа с връзки?
15. Защо стойността за `Id` се подава като параметър, а не се слепва с текста на заявката? Дай три причини.
16. Кога се използват `ExecuteReader`, `ExecuteScalar` и `ExecuteNonQuery`?
17. Какво връща `SCOPE_IDENTITY()`? Защо „Фотография“ получи номер 6, а не 5?
18. Кога се появява `SqlException` и кога `InvalidOperationException`? Дай по един пример.
19. Защо ограниченията за дължина в модела трябва да съвпадат с колоните в базата? Какво става, ако липсват?

## 14. Домашна работа

1. **Брой клубове.** Добави в хранилището метод `int BroiKlubove()`, който връща броя на клубовете с `SELECT COUNT(*) FROM Klubove` и `ExecuteScalar`. Покажи числото на началната страница. Кой метод на `SqlCommand` използва и защо?
2. **Клубове в ден.** Добави метод `List<Klub> KluboveVDen(string den)`, който връща клубовете в даден ден със `WHERE Den = @den`, и действие, което го показва. Ако `den` липсва или е празен, действието да **не** вика хранилището, а да пренасочва към всички клубове. Провери `?den=петък`, `?den=неделя` и адреса без `?den=`.
3. **Карта на грешките.** Направи умишлено три грешки от т. 9, които не са на снимка. За всяка запиши: какво промени, какво съобщение видя, дали е `SqlException`, на кой ред в твоя код спря.

## 15. Какво да запомните

- Данните са в **база данни**; приложението е **клиент** на сървъра за бази данни.
- Пакет: **`Microsoft.Data.SqlClient`**; класове: **`SqlConnection` → `SqlCommand` → `SqlDataReader`**.
- Текст на кирилица: колона **`NVARCHAR`**, стойност **`N'…'`**.
- Низът за връзка е в **`appsettings.json`** → `ConnectionStrings`; в JSON `\` се пише `\\`.
- Целият код за базата е в **хранилище**; регистрира се с **`AddScoped`** и се получава в конструктора на контролера.
- **`Open()`** преди заявката; **`Read()`** преди всяко четене; **`using`** за всичко, което се отваря.
- **`Get…`** според типа на колоната: `INT` → `GetInt32`, `NVARCHAR` → `GetString`.
- Стойност отвън → **само като параметър** `@име`.
- `ExecuteReader` – редове; `ExecuteScalar` – една стойност; `ExecuteNonQuery` – брой засегнати редове.
- `SqlException` – проблем с връзката, входа, заявката или правилата на базата; първият ред на съобщението казва причината, първият ред с името на проекта – мястото.
- Ограниченията в модела (`[StringLength]`, `[Range]`) трябва да съвпадат с колоните в базата.

## 16. Свързани уроци и упражнения

- [Урок 1. Работа с MVC концепцията – модел, изглед, контролер](urok-01-mvc.md) – приложението, което продължаваме.
- [Раздел 1, Урок 3. Клиент-сървър комуникация](../razdel-1/urok-03-klient-sarvar-komunikatsia.md) – трислойната архитектура.
- [Упражнение 2. „Училищни клубове“ с база данни](../../praktika/razdel-3/uprazhnenie-02-bd.md) – практическото упражнение към урока.
- [Пътят на данните](../../interaktivni/razdel-3/patyat-na-dannite.html){: target="_blank" } – интерактивни мисии.
- [Microsoft Learn: Introduction to Microsoft.Data.SqlClient namespace](https://learn.microsoft.com/en-us/sql/connect/ado-net/introduction-microsoft-data-sqlclient-namespace) – официална документация (на английски).

---

*Урокът е разработен по материалите „Комуникация на БД в уеб приложение“ от курса на [ИТ Кариера](https://it-kariera.mon.bg/e-learning/), разпространявани под лиценз [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.bg), като е допълнен и преработен.*
