# Lönekollen

Lönekollen är en app för att visa anställda och deras lönespecifikationer. Det är ett **övningsprojekt**. Utvecklaren gör LIA på SD Worx, där hen jobbar med frontend (Angular) i deras löneapp och gör vissa ändringar i backend (C#). SD Worx kodbas är mycket stor, så den här appen är en enklare egen version för att lära sig samma tekniker och förstå hur en löneapp fungerar.

## Hur AI:n ska hjälpa till
- Utvecklaren är **nybörjare**: har läst 1 år, främst **Java**, och har bara 1–2 månaders erfarenhet av Angular. C# är nytt.
- **Utvecklaren skriver koden själv.** Ändra inte i projektets filer om utvecklaren inte uttryckligen ber om det. Guida i stället: förklara, peka ut fil och plats, och visa gärna korta exempel.
- **Förklara, skriv inte bara kod.** Berätta varför en lösning fungerar och vad koncepten heter. Jämför gärna C# med Java (till exempel properties jämfört med getters och setters). Utvecklaren har **aldrig använt Java Streams**, så jämför LINQ med vanliga `for`-loopar i Java och med den SQL som EF Core skapar, inte med Streams.
- Gör små ändringar i taget som utvecklaren kan följa. Föreslå hellre nästa steg än att bygga allt på en gång.
- Välj vanliga och tydliga mönster före smarta lösningar. Om en kortare eller modernare lösning finns, nämn den, men börja med den som är lättast att förstå.
- Använd samma stil som en typisk stor företagsapp i Angular: NgModules, `@Input` och `@Output`, RxJS-`Subject` i services. Använd inte signals eller standalone om utvecklaren inte ber om det.
- Svara på svenska.

## Lärandemål
Följande används mycket i SD Worx löneapp och ska tränas i det här projektet:

| Koncept | Hur det kan övas här |
|---|---|
| `@Input` | Skicka en anställd från en lista till en barnkomponent, till exempel ett kort eller en detaljpanel |
| `@Output` + `EventEmitter` | En barnkomponent talar om för föräldern att något har klickats eller valts |
| `Subject` / `BehaviorSubject` | En service som delar data mellan komponenter som inte är förälder och barn, till exempel "vald anställd" eller notiser |
| `ngOnChanges` | En komponent räknar om nettolön, skatt och annat när ett `@Input` ändras |
| Breadcrumbs | Brödsmulor byggs från routerns `data` och `ActivatedRoute`, till exempel Anställda › Anna Svensson › Lönespec |
| `setTimeout(() => ...)` | Notiser som försvinner efter några sekunder. Förstå också varför `setTimeout` ibland används för att skjuta upp kod till nästa change detection-varv |
| Bootstrap | Layout, kort, tabeller och breadcrumb-komponenten |
| LINQ | Filtrera, summera och gruppera i backend med `Where`, `Select`, `Sum` och `GroupBy`, till exempel lönekostnad per roll |
| Stored procedures | Skriv en procedur i SQL Server (till exempel `sp_BeraknaLonespec` eller lönekostnad per månad), lägg den i en EF Core-migration och anropa den med `FromSql` och `ExecuteSql`. Jämför med samma logik skriven i LINQ. Kräver att databasen är på plats först. |
| `using` | Två betydelser i C#: `using X;` överst i filen motsvarar `import` i Java. `using var x = ...` och `using (...) { }` stänger och städar ett objekt (`IDisposable`) automatiskt när blocket är slut, som try-with-resources i Java. Används ofta runt databasanslutningar och transaktioner. |
| Transaktioner (`transactional`) | Flera databasändringar som antingen lyckas alla eller ångras alla, till exempel att spara en lönespec och dess rader samtidigt. Öva med `BeginTransaction()`, `Commit()` och `Rollback()` i EF Core, gärna inuti `using`. Ta reda på exakt hur SD Worx gör: ett eget `[Transactional]`-attribut, `TransactionScope` eller något annat. Jämför med `@Transactional` i Spring. |
| Dapper | En lättviktig "micro-ORM" där man skriver SQL själv och Dapper mappar resultatet till C#-objekt. SD Worx använder både EF Core och Dapper. Öva genom att skriva en query med Dapper (`QueryAsync<Employee>`) bredvid motsvarande EF Core-kod och jämföra dem, till exempel för att anropa en stored procedure. |
| `lastValueFrom` | RxJS-funktion som gör om en Observable till ett Promise, så att man kan använda `await` i stället för `subscribe`. Öva genom att skriva en metod i `AnstalldService` med både `subscribe` och `await lastValueFrom(...)` och jämföra dem. |
| Wizard | Ett formulär i flera steg med "Nästa" och "Tillbaka", till exempel "Lägg till anställd": steg 1 personuppgifter, steg 2 roll och lön, steg 3 granska och spara. Tränar formulär och validering, delad data mellan stegen via en service med `BehaviorSubject`, `@Input`/`@Output` mellan steg-komponenter och föräldern, och till sist ett `POST`-anrop till backend (gärna i en transaktion). Stegen kan också vara child routes, så att breadcrumben visar var man är. |

### Status (2026-12-29)
- **Har övats:** `@Input`, `@Output`, `BehaviorSubject`, `ngOnChanges`, breadcrumbs, `setTimeout`, stored procedure med `FromSql`, `async`/`await`, Dapper (`QueryAsync` med och utan parameter), `using var`, `lastValueFrom`
- **`lastValueFrom` (2026-12-29):** hämtningen i `Employee.ngOnInit` skrevs om från `subscribe` till `async` och `await lastValueFrom(...)` med `try`/`catch (err)`. Den gamla `subscribe`-koden ligger kvar bortkommenterad för jämförelse. Utvecklaren skrev koden själv med små ledtrådar (glömde först `async` och att använda värdet). Frågade om och förstod: att `lastValueFrom` gör om en Observable till ett Promise (som `Task` i C#), att den väntar på det *sista* värdet och därför bara fungerar på Observables som tar slut (HTTP, inte `router.events` eller `BehaviorSubject`), att `firstValueFrom` finns, varför man ändå ofta använder `subscribe` (avbryta, `pipe`-operatorer, Angulars standard), varför servicen ska returnera en Observable (låt den som anropar välja), och andra sätt att läsa en Observable (`async`-pipen och `toSignal`).
- **Påbörjat:** Bootstrap, LINQ med `GroupBy`, `Count` och `Sum` och samma fråga i Dapper med SQL `GROUP BY` (lönekostnad per roll). Koden gjordes med mycket AI-hjälp. Utvecklaren förstår `GroupBy`, `Sum` och `Count` men behöver skriva en sådan fråga själv för att det ska fastna.
- **Medellön per roll (2026-12-29, branchen `averagesalarybyrole`):** uppgiften var först `GroupBy` för alla roller, men utvecklaren började på en enklare variant: en roll in och medellönen ut. Skrev själv `Where(e => e.Roll == role)` (efter förklaring, eftersom hen kände till `findByRole` från Spring men inte `Where`), en `foreach` med summa och division, och `decimal?` med `null` till `NotFound()` för okända roller. Kom själv fram till att `0` inte kan betyda "rollen finns inte", eftersom någon kan ha lönen 0. Körde fast på: `foreach (var e in lista)`, `=+` jämfört med `+=` och att summan ska deklareras före loopen, `Count` i stället för `length`, att `Count` (property på `List`) och `Count()` (LINQ) båda finns, att kontrollen måste ske före divisionen i servicen och inte efteråt i controllern, och query-parametrar (`?role=...`, som `@RequestParam` i Spring). AI:n visade `Average(e => e.Lon)` som ersättning för loopen. Det står inte om utvecklaren bytte till den. I frontend skrevs `getAverageSalaryByRole` i `AnstalldService` och komponenten `Averagesalarybyrole` (input med `[(ngModel)]`, knapp och `subscribe`), som visas i `Employees`. Körde fast på: `?role=` (namnet saknades), `error` och inte `err` i `subscribe`, och `[(ngModel)]="role"`. `GroupBy` för alla roller är fortfarande kvar att skriva själv.
- **Medellön för alla roller med `GroupBy` (2027-01-01, inte committat, ligger på `brodsmulor-varv3`):** `GET /api/employee/averagesalaryperrole` returnerar `List<SalaryByRole>` (`Roll`, `Total`, där `Total` är medellönen). Utvecklaren skrev det nästan helt själv med små ledtrådar och utan att titta på `GetSalaryCostByRole`: `GroupBy(e => e.Roll).ToListAsync()`, en yttre `foreach` över grupperna och en inre över de anställda, summa och division med `Count()`, en lista som fylls med `Add` och `return`. Lade själv till `return` och en kommentar med egna ord. Förklarade `GroupBy` själv som "en lista av listor" (plus etiketten `Key`). Körde fast på: att `Console.WriteLine` av ett objekt bara visar typnamnet (skriv `grupp.Key`, `e.Namn`), att utan `ToListAsync()` körs ingen fråga och då går det inte att använda `await` (`IQueryable` jämfört med `Task`), att `sum` ska nollställas inne i den yttre loopen, `${x}` (TypeScript) jämfört med `{x}` i C#-stränginterpolation, objekt skrivna som i TypeScript (`{ Total: sum }`) i stället för `new SalaryByRole { Total = sum }` (object initializer), att listan skapades inne i loopen, och `ActionResult<SalaryByRole>` i stället för `ActionResult<List<SalaryByRole>>` (samma fel som `[]` i TypeScript). Kom inte ihåg camelCase i JSON (tredje gången) men fick rätt efter en ledtråd. Kände sig som en nybörjare och tyckte att det var "sjukt avancerat". Påminn om att felen mest gäller syntax och inte förståelse. Kan byta namn från `Total` till `MedelLon` och skriva om loopen med `Select` och `Average`.
- **Kvar:** transaktioner, wizard

### "Bygg från början"-pass
Utvecklaren vill ibland öva genom att bygga något helt själv, för att ta fram kunskapen ur minnet i stället för att läsa om gammal kod. Så går ett pass till:
1. AI:n ger en uppgift som beskriver **vad** som ska byggas, inte hur. Uppgiften ska mest bestå av koncept som redan har övats, plus högst en ny sak.
2. Utvecklaren bygger utan att först titta i gammal kod.
3. Om utvecklaren kör fast får hen först en liten ledtråd och mer hjälp bara om det behövs. Att titta i egen gammal kod är okej, men notera vad det gällde, eftersom det är det som behöver repeteras.
4. När uppgiften är klar går AI:n och utvecklaren igenom koden tillsammans.

Första passet (`/lonekostnad`) gjordes 2026-12-23. Se "Att repetera" nedan.

### Återkommande övning: brödsmulor
Utvecklaren vill bygga brödsmulorna från början flera gånger (ungefär 10) tills det sitter. Den första versionen byggdes med mycket AI-hjälp och förstods inte. 2026-12-23 byggdes den om steg för steg tillsammans med AI:n, och utvecklaren tyckte att det var mycket svårt.
- **Föreslå ett nytt varv** när det har gått några dagar sedan förra varvet. Sprid ut varven i stället för att göra flera samma dag.
- **Variera lite** mellan varven, till exempel en tredje nivå (Anställda / Anna Svensson / Lönespec), namnet via `BehaviorSubject` i stället för "Anställd", eller en ny gren som `/lonekostnad`.
- **Stegen som karta** (ge dem en i taget och bara som stöd, inte som facit): 1) skapa komponenten och lägg den i `app.html` utanför `<router-outlet>`, 2) fast HTML med Bootstraps `breadcrumb`, `breadcrumb-item` och `active`, 3) en array av `Brodsmula` (`text`, `lank`) och `@for` med `@if`/`@else` för länk eller inte, 4) `Router` i konstruktorn och `router.events` filtrerat på `NavigationEnd`, 5) `data` på routerna och läsning med `ActivatedRoute`, `firstChild` och `snapshot.data`, 6) `children` i routerna så att brödsmulan kan gå nedåt i trädet, 7) namnet på den anställda via en service.
- **Varv som gjorts:**
  - **Varv 1 (2026-12-23 till 2026-12-24):** alla 7 steg klara, steg för steg med mycket AI-hjälp. Utvecklaren plattade först till routerna och såg att `anstallda/:id` då inte vet att den hör till Anställda. Det är skälet till `children`. Körde fast på: att en brödsmula är en vanlig komponent, att `:id` i en länk bara är text, att `''` som `lank` betyder "ingen länk" (falsy), att barn ärver förälderns `data` (därför villkoret `text2 && text2 !== text`), och att namnet ska skrivas till `this.smulor[1].text` och inte till routens `data`. Nästa varv: vänta några dagar.
  - **Varv 2 (2026-12-26 till 2026-12-29, branchen `brodsmular-varv2`):** alla 7 steg klara, med mindre hjälp än i varv 1. Steg 1 gjordes helt själv, och steg 2–5 med små ledtrådar. I steg 6 behövde utvecklaren mer hjälp: AI:n gav villkoret `text2 && text2 !== text1` och länken `'/' + firstChild?.routeConfig?.path` (i stället för `event.url`, som pekade på sidan man redan stod på). I steg 7 skrev utvecklaren servicen med `BehaviorSubject` och `next(anstalld.namn)` i `Employee` själv. Men `subscribe` på `valtNamn` lades först inne i `NavigationEnd`, vilket ger ett tidsproblem (namnet kommer från API:t efter att brödsmulorna är byggda) och en ny prenumeration vid varje sidbyte. AI:n skrev den slutliga `ngOnInit` på begäran, med två separata `subscribe`. Utvecklaren var trött och kände sig vilse under steg 6 och 7, särskilt efter några dagars uppehåll. **Nästa varv:** ge kortare svar, en sak i taget, och repetera särskilt arvet av `data`, `routeConfig.path` och varför `valtNamn` ska ha en egen `subscribe` utanför `router.events`. Körde fast på: `===` jämfört med `instanceof` för `NavigationEnd`, att `NavigationEnd` saknar `data` (den finns i `ActivatedRoute`), att `data` ska vara ett objekt med nyckel och läsas med `data['brodsmula']`, att `push` gör listan längre för varje sidbyte (töm den först), att barnets path är relativ (`':id'`, inte `'anstallda/:id'`), och att en förälder med `component` visar barnen inuti sig (därför ingen komponent på föräldern och ett barn med `''`). Frågade också vad skillnaden är mellan `Router` och `ActivatedRoute` och varför brödsmulan ligger utanför `<router-outlet>`. Blev trött mot slutet, så sluta hellre i tid.
  - **Varv 3 (2026-12-30 till 2026-12-31, branchen `brodsmulor-varv3`, inte committat):** steg 1–6 klara, nästan helt själv. Steg 7 (namnet via en service) gjordes inte, eftersom utvecklaren tyckte att varvet var bra nog. AI:n tog bort den gamla brödsmulan på begäran innan varvet. Gjorde själv: komponenten, `@for`, Bootstrap-strukturen (`ol.breadcrumb`, `li.breadcrumb-item`, `active`), `@if`/`@else` med `lank: ''`, `instanceof NavigationEnd`, att tömma listan, `data['brodsmula']`, villkoret `text2 && text2 != text1` (fick det av AI:n i varv 2) och länken från `firstChild?.routeConfig?.path`. Såg själv att `event.url` är sidan man redan står på. Körde fast på (små ledtrådar): `routerLink="..."` utan hakparenteser är text, citattecken runt `[routerLink]`-värdet och de två sorterna av hakparenteser (Angular-bindning jämfört med TypeScript-array), `data` som objekt med nyckel, `this.` framför `activatedRoute`, var `snapshot` syns i konsolen, att roten har tom `data` och `component: null`, `?.[...]` jämfört med `?.path`, och varför `path` läses med punkt men `data` med hakparenteser (`Route` har bestämda fält, `Data` är som en `Map`). Samma två fel i `children` som i varv 2: `'anstallda/:id'` i stället för `':id'` och `component` på föräldern. Förstod varför den sista brödsmulan är `active` först med jämförelsen med adressfältet i Utforskaren. Frågade om det är normalt att det går segt och om det är värt det (svar: ja och ja, men det behövs inte 10 varv om det sitter tidigare). **Kvar som utvecklaren själv nämnde:** den enda brödsmulan på Anställda och Lönekostnad är en länk till sidan man står på, men borde vara `active` utan länk. Länken saknar `/` i början. **Nästa varv:** öva extra på `children` (relativ path och ingen komponent på föräldern), och ta med steg 7. Om varvet går helt utan hjälp, byt till en variant, till exempel en tredje nivå.

### Att repetera
Koncept som utvecklaren var osäker på i quizet 2026-12-01. Ta gärna upp dem igen i en kort fråga eller när de dyker upp i koden.
- **`?` i C# (nullable reference types):** `Employee?` säger till kompilatorn att värdet kan vara `null`, och kompilatorn varnar om det används utan null-kontroll. Det skyddar inte mot krascher. Det är null-kontrollen (`if (x == null)`) som gör det.
- **Pipelinen i `Program.cs`:** Före `builder.Build()` registreras tjänster i DI-containern. Efter `Build()` byggs pipelinen av middleware (`app.Use...`, `app.Map...`) som varje request går igenom uppifrån och ned. Ordningen spelar roll.
- **`[Route("api/[controller]")]`:** Kunde URL:en men inte varför. `[controller]` ersätts med klassnamnet utan ändelsen `Controller`.
- **Bindningssyntax i Angular-templates** (osäker 2026-12-06): `namn="..."` betyder att värdet är text, `[namn]="..."` att värdet är kod (property binding), `(namn)="..."` att koden körs när något händer (event binding), och `{{ ... }}` visar ett värde. Var förvirrad av de två sorterna av hakparenteser i `[routerLink]="['/anstalld', a.id]"`: de yttre är Angular-bindning, de inre är en vanlig TypeScript-array. Relativ länk (`'anstalld'`) jämfört med absolut (`'/anstalld'`).

Quiz 2026-12-30 (10 frågor: 4 rätt, 4 nästan, 2 fel). **Rätt:** `@Input`/`@Output`, varför en service i stället för `@Input` mellan syskon, `Where` som `WHERE`, arv av `data` till barnet `''` (var vilse på det i varv 2, så det har fastnat). **Repetera:**
- **`namn="..."` är text:** glömde den formen igen i bindningsfrågan. Beskrev `{{ }}` som "escapar HTML" i stället för interpolation som visar ett värde.
- **`lastValueFrom` väntar på att strömmen tar slut:** visste att den gör om till ett Promise och tar det sista värdet, men kopplade inte ihop det med att `router.events` aldrig tar slut.
- **`complete`:** kom ihåg `next` och `error` men inte `complete` i `subscribe({ ... })`.
- **`decimal?`:** rätt idé (kan vara `null`), men sa TypeScript i stället för C#. För värdetyper som `decimal` gör `?` att typen faktiskt kan hålla `null`.
- **`Program.cs` före/efter `Build()`:** visste inte. Andra gången det missas (se ovan).
- **camelCase i JSON:** svarade `TotalLon` i stället för `totalLon`. Andra gången det missas (se nedan). Tredje gången 2027-01-01 (svarade "ingen aning" om fälten i `SalaryByRole`).
- **Syntax som blandas ihop mellan TypeScript och C#** (2027-01-01): `${x}` jämfört med `{x}` i stränginterpolation, objekt med `{ a: 1 }` jämfört med `new Klass { A = 1 }`, och `add`/`length` jämfört med `Add`/`Count`.

Från första "Bygg från början"-passet (`/lonekostnad`, 2026-12-23). Utvecklaren tyckte att passet var svårt och behövde mycket hjälp med de här fyra sakerna:
- **`[]` i TypeScript-typer:** `Observable<LonekostnadPerRoll>` är ett objekt och `Observable<LonekostnadPerRoll[]>` är en lista. Glömde `[]` i servicen och förstod inte felet `Type 'X' is missing the following properties from type 'X[]': length, pop, push...`. Ett sådant fel betyder att typen är ett objekt där det borde vara en array. Använde också `push` på hela svaret i stället för att tilldela det med `=`, men kom själv fram till att `=` var rätt.
- **camelCase i JSON:** C#-properties som `Roll` och `TotalLon` blir `roll` och `totalLon` i JSON-svaret. Skrev interfacet med stora bokstäver, och då blev värdena tomma utan något fel. Öppna API-adressen i webbläsaren och jämför fältnamnen.
- **HTML-tabeller:** strukturen är `table`, sedan `thead`/`tbody`, sedan `tr` och sist `th`/`td`. Satte först värdena i var sin `tr` i stället för `td` i samma `tr`, och vände på `thead` och `tr`. En `tr` per varv i `@for`.
- **Routens plats i route-trädet:** lade `lonekostnad` som barn till `anstallda` (efter `:id`, som då fångar adressen) i stället för som en egen gren bredvid. Den första route som matchar vinner.

Lönedomänen som appen kan växa mot: bruttolön, preliminärskatt, nettolön, arbetsgivaravgift, semester, frånvaro och lönespecifikation per månad. Håll beräkningarna förenklade och skriv tydligt i koden att de är förenklade.

Repot har två delar:

- `LonekollenApi/`: backend i ASP.NET Core Web API (.NET 10, C#) med controllers och EF Core mot SQL Server
- `lonekollen/`: frontend i Angular 21 med Bootstrap 5 och SCSS, tester körs med Vitest

## Kommandon

Backend (kör i `LonekollenApi/`):
- `dotnet run`: startar API:t på http://localhost:5137 (eller använd https-profilen: https://localhost:7119)
- `dotnet build`
- API-anrop för manuell testning finns i `LonekollenApi.http`

Frontend (kör i `lonekollen/`):
- `npm start`: startar `ng serve` på http://localhost:4200
- `npm run build`
- `npm test`: kör Vitest-testerna

## Arkitektur

### Backend
- `Program.cs`: registrerar tjänsterna (DI), OpenAPI (bara i Development), CORS för `http://localhost:4200` och controllers
- `Controllers/EmployeeController.cs` (alla `async`), under `/api/employee`: `GET /`, `GET /{id}`, `GET /role/{role}`, `GET /salarycostbyrole`, `GET /highestsalary`, `GET /averagesalarybyrole?role=...` (404 om rollen saknas) och `GET /averagesalaryperrole` (medellön för alla roller med `GroupBy` och loopar, returnerar `List<SalaryByRole>`). Samma fast med Dapper: `GET /dapper`, `GET /dapper/role/{role}` och `GET /dapper/salarycostbyrole`
- `Service/EmployeeService.cs`: registrerad som scoped. Hämtar med EF Core via `LonekollenDbContext` (`ToListAsync`, `FirstOrDefaultAsync`) och med Dapper via en egen `SqlConnection` i `using var` (`QueryAsync`). `GetByRoll` anropar en stored procedure med `FromSql`. `GetSalaryCostByRole` grupperar med LINQ (`GroupBy`, `Count`, `Sum`), och Dapper-versionen gör samma sak med SQL `GROUP BY`. `GetEmployeeWithHighestSalary` använder `OrderByDescending` och `FirstOrDefaultAsync`. `GetAverageSalaryByRole` filtrerar med `Where` och returnerar `decimal?` (`null` när inga anställda har rollen)
- `Models/LonekostnadPerRoll.cs`: DTO med `Roll`, `Antal` och `TotalLon`
- `Data/LonekollenDbContext.cs`: EF Core-kontext med `Employees`. Tre anställda seedas med `HasData` i `OnModelCreating`. Connection-strängen `LonekollenDb` ligger i user secrets, inte i appsettings
- `Migrations/`: `InitialCreate`, `SeedEmployees` och `SpHamtaAnstalldaMedRoll` (skapar proceduren `sp_HamtaAnstalldaMedRoll`). Kör `dotnet ef database update` för att skapa databasen
- `Models/Employee.cs`: innehåller `Id`, `Namn`, `Roll` och `Lon` (decimal)

### Frontend
- Appen använder **NgModules** (`app-module.ts`, `standalone: false`), inte standalone-komponenter. Nya komponenter ska deklareras i `AppModule`.
- Routing finns i `app-routing-module.ts`: `/lonekostnad` visar `Lonekostnad`. `anstallda` är en route utan komponent med `children`: `''` visar `Employees` och `:id` visar `Employee`. Texten till brödsmulorna ligger i routernas `data` under nyckeln `brodsmula`
- `app.html` är ramen: en meny med `routerLink` och `routerLinkActive`, sedan `<app-breadcrumb />` och `<router-outlet />`
- Komponenter ligger i `src/app/components/`:
  - `Employees`: listan över anställda och sökning på roll
  - `Employee`: sidan för en anställd. Hämtar den anställda med `await lastValueFrom(...)` i en `async ngOnInit` och visar `Payslip`. (I varv 3 skickas inget namn till brödsmulan, eftersom steg 7 inte gjordes)
  - `Payslip`: tar emot `anstalld` via `@Input`, räknar skatt och nettolön i `ngOnChanges` och skickar `approve` via `@Output`
  - `Lonekostnad`: visar lönekostnad per roll i en Bootstrap-tabell när man klickar på en knapp
  - `Averagesalarybyrole`: ett fält för roll och en knapp som visar medellönen för rollen. Visas inuti `Employees`. (Det finns också en oanvänd komponent `Averagepaycostbyrole` som troligen kan tas bort)
  - `Breadcrumb`: lyssnar på `NavigationEnd` och bygger en array av `{ text, lank }` från routernas `data` på två nivåer (`firstChild` och `firstChild.firstChild`). Länken till första nivån tas från `routeConfig.path`. Varv 3 har ingen `BrodsmulaService`, så den andra nivån visar "Anställd" och inte namnet (varv 2 på `main` hade servicen med `valtNamn`)
- `lonekostnad-service.ts`: `getLonekostandPerRoll()` hämtar `GET /api/employee/salarycostbyrole`
- Modeller i `models/`: `Anstalld` och `lonekostnad` i `lonekostnadperroll.ts`. Typen för en brödsmula skrivs direkt i `Breadcrumb` i varv 2 (modellen `Brodsmula` från varv 1 är borttagen)
- Appen byggs om från grunden. De tidigare testkomponenterna för `@Input`/`@Output` (`AnstalldKort`, `Detaljpanel`, `AnstalldaSida`, `LonespecSida`) är borttagna men finns i git-historiken.
- `anstalld-service.ts`: `getEmployees()`, `getEmployeeById(id)`, `getEmployeesByRole(role)` och `getAverageSalaryByRole(role)` anropar API:t med `HttpClient` och returnerar en Observable
- Modellen `Anstalld` (`models/anstalld.ts`) motsvarar backendens `Employee`, med fält i camelCase

## Konventioner
- Domännamnen är på **svenska**, till exempel `Anstalld`, `hamtaMedId`, `Namn` och `Lon`. Fortsätt med det i ny kod, även om vissa klassnamn i backend är på engelska (`Employee`, `EmployeeService`).
- Frontend formateras med Prettier enligt `.prettierrc`
- C# använder nullable reference types och file-scoped namespaces. `EmployeeController` använder primary constructor, medan `EmployeeService` och `LonekollenDbContext` har vanliga konstruktorer

## Möjliga nästa steg
- Nästa varv av brödsmulorna (varv 4, se "Återkommande övning: brödsmulor") om några dagar efter 2026-12-31. Committa och merga `brodsmulor-varv3` först
- Nytt quiz om några dagar med fokus på det som missades 2026-12-30 (se "Att repetera"), särskilt `Program.cs` (missat två gånger) och camelCase (missat tre gånger)
- Repetera `GroupBy` om några dagar efter 2027-01-01 med en liknande uppgift från början, till exempel högsta lönen per roll. Skriv sedan om `averagesalaryperrole` med `Select` och `Average` i stället för loopar och jämför med SQL `GROUP BY` och `AVG`
- Committa `GroupBy`-arbetet (det ligger på `brodsmulor-varv3` tillsammans med varv 3)
- Lärandemål som är kvar: transaktioner och wizard
