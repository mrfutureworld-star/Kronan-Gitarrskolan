# Gitarrskolan

En statisk, svensk nybörjarguide för gitarr. Fungerar på mobil och dator och kan publiceras gratis med GitHub Pages.

## Publicera på GitHub

1. Skapa ett nytt repository på GitHub, exempelvis `gitarrskolan`.
2. Ladda upp alla filer och mappar i den här ZIP-filen till repositoryts rot.
3. Öppna **Settings → Pages**.
4. Under **Build and deployment**, välj **Deploy from a branch**.
5. Välj branch `main` och folder `/ (root)`, tryck **Save**.
6. Vänta någon minut. GitHub visar adressen till din publicerade hemsida under Pages.

## Innehåll

- Startguide och gitarrens sex strängar
- Interaktiva ackorddiagram för Em, G, C, D, A, Am, E, Dm och A5
- Lektioner från grunderna till rock/metal-teknik
- Metronom med justerbart tempo och knacka-tempo-funktion
- Sökbart låtbibliotek med genre- och nivåfilter

## Bygga ut till tusentals låtar

Startbiblioteket finns i `app.js` i arrayen `songs`. Lägg till fler poster med samma struktur. Lägg bara in fullständiga noter, tabulatur och låttexter om du har rätt att publicera dem. För upphovsrättsskyddade låtar kan du i stället lagra titel, artist, genre, svårighetsgrad och en länk till en auktoriserad källa.

## Anpassning

- Utseende: `style.css`
- Sidans innehåll: `index.html`
- Ackord, lektioner, låtar och interaktioner: `app.js`

Allt körs lokalt i webbläsaren. Ingen server eller API-nyckel behövs.
