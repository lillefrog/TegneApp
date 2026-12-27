# Tegneapp: sådan kommer den på tabletten

Appen er en web-app (PWA): almindelige HTML/JS-filer, som Chrome på tabletten kan installere som en app med eget ikon. Den kører i fuld skærm og virker uden internet, når den først er hentet én gang.

## Prøv den på Windows først
Dobbeltklik på `index.html`, så åbner den i din browser. Du kan tegne med musen. Offline-delen og installationen virker først, når filerne ligger på en webadresse (https).

## Læg den på nettet (gratis, med GitHub Pages)
1. Opret en gratis konto på github.com.
2. Lav et nyt repository, f.eks. `tegneapp`, og sæt det til **Public**.
3. Vælg "Add file → Upload files" og træk alle filerne fra denne mappe ind. Tryk "Commit changes".
4. Gå til **Settings → Pages**. Under "Branch" vælger du `main` og `/ (root)`, og så trykker du Save.
5. Efter et minuts tid ligger appen på `https://DIT-BRUGERNAVN.github.io/tegneapp/`

## Installer på tabletten
1. Åbn adressen ovenfor i **Chrome** på tabletten.
2. Tryk på menuen ⋮ og vælg **Føj til startskærm / Installer app**.
3. Nu er der et ikon ("Tegn"), som åbner appen i fuld skærm.

## Børnesikring: lås tabletten til appen
Samsung har en funktion, der hedder **Fastgør apps** (på engelsk "Pin windows"):
- Indstillinger → Sikkerhed og privatliv → Flere sikkerhedsindstillinger → **Fastgør apps** → slå til. Menunavnene kan variere lidt fra én One UI-version til en anden. Søg efter "fastgør" i Indstillinger, hvis du ikke kan finde den.
- Åbn Tegneappen, tryk på knappen "Seneste apps" (|||), tryk på appens ikon øverst og vælg **Fastgør denne app**.
- Sådan låser du op igen: hold **Tilbage** og **Seneste apps** nede samtidig. Vælg gerne, at den skal bede om PIN-kode, når den låses op.

## Hvad appen kan
- 12 store farver, 3 penselstørrelser, viskelæder og en fyldespand.
- Pilen fortryder (op til 12 skridt).
- Billed-knappen åbner stregtegningerne, som kan farvelægges med pensel eller spand. Malingen er let gennemsigtig, så stregerne kan ses igennem. Hvor dækkende den er, styres af `--paint-opacity` øverst i `index.html` (1 = helt dækkende).
- Kamera-knappen gemmer tegningen som et JPEG-billede. På tabletten havner det i mappen **Download**, og det kan ses i **Galleri**. Gentagne tryk inden for 3 sekunder ignoreres, så der ikke bliver lavet en masse kopier.
- Skraldespanden starter forfra, men først efter et tryk på det grønne flueben. Det kan også fortrydes.
- Åbne vinduer (tegninger og "ny tegning?") lukker af sig selv efter 20 sekunder uden tryk. De lukker også, når man trykker på den mørke baggrund uden for vinduet. Tiden kan ændres i `AUTO_CLOSE_MS` i `index.html` (20000 = 20 sekunder).
- Tegningen gemmes automatisk og er der igen, når appen åbnes næste gang.
- Knib-zoom, rulning, lang-tryk-menuer og Androids tilbage-knap er slået fra, så appen ikke lukker ved et uheld.

## Ret i tegningerne eller lav nye
Hver tegning er en `.svg`-fil i mappen `tegninger`. Du kan åbne dem og rette i dem med det gratis tegneprogram **Inkscape** (inkscape.org).

**Ret en tegning:** Åbn filen i Inkscape, ret den, og gem med Ctrl+S. Hvis Inkscape spørger om format, vælger du "Inkscape SVG" eller "Almindelig SVG". Begge virker.

**Regler, så fyld-spanden virker:**
- Stregerne skal være sorte eller mørke. Fyld-spanden stopper ved mørke streger.
- Former skal lukkes helt, ellers løber farven ud. Selv et lille hul får farven til at løbe ud.
- En form med **hvid fyld** dækker det, der ligger bagved. Det bruges til lag, f.eks. et ben foran kroppen.
- Siden er 400 × 300. Andre størrelser virker også, for tegningen skaleres, så den passer.

**Lav en ny tegning:** Kopier en eksisterende fil, eller lav en ny side i Inkscape på 400 × 300 px. Gem den i mappen `tegninger` med et navn uden æ, ø og å, f.eks. `enhjoerning.svg`. Åbn derefter `tegninger/liste.js` i Notesblok og tilføj navnet på listen. Rækkefølgen i listen er rækkefølgen i galleriet.

**Fjern en tegning:** Slet linjen i `liste.js`.

**Afprøv:** Når du dobbeltklikker på `index.html` på pc'en, kan du se tegningerne, men fyld-spanden virker ikke. Det skyldes en sikkerhedsregel i browseren for filer, der åbnes direkte fra disken. Fyld-spanden virker, når appen åbnes fra GitHub-adressen.

**Opdatering på tabletten:** Upload de rettede filer til GitHub. Appen starter altid fra den kopi, der er gemt på tabletten, så den åbner med det samme, også uden internet. Hvis der er internet, henter den samtidig den nye version i baggrunden. Ændringerne vises derfor først, **anden gang** appen åbnes efter en opdatering.

## Filer
- `index.html`: selve appen
- `tegninger/`: alle stregtegningerne som .svg-filer
- `tegninger/liste.js`: hvilke tegninger der vises, og i hvilken rækkefølge
- `manifest.json`: navn, ikon og fuldskærm til installationen
- `sw.js`: gør, at appen virker uden internet
- `icon-192.png`, `icon-512.png`: app-ikonet
