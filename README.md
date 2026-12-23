# LinAG 1

Lern-App (PWA) für die Prüfung *Lineare Algebra und Geometrie 1*: https://leonhard-geroe.github.io/linag-trainer/

- **Schnelltest:** eine Aussage nach der anderen, sofort mit Begründung. Mindestens jede dritte Frage wiederholt etwas, das zuletzt nicht gesessen ist, und richtig Beantwortetes kommt nach immer längeren Pausen wieder. Unter „Auswahl“ lassen sich Abschnitte, nur Fehler und Multiple Choice einstellen.
- **Prüfungssimulation:** 15 Aufgaben mit je drei Aussagen, Punkte 4/1/0. Aufgaben, die in echten Prüfungen oft vorkamen, werden bevorzugt. Eine angefangene Prüfung bleibt gespeichert.
- **Stoff:** Begriffe, Sätze und typische Irrtümer zu jedem Abschnitt, dazu der eigene Fortschritt.

Läuft ohne Build-Schritt und offline. Am Handy im Browser „Zum Startbildschirm hinzufügen“ wählen.

## Daten

`data/sections.js` enthält die Abschnitte und den Stoffstand (`STAND_DEFAULT`). Spätere Abschnitte werden nicht abgefragt.

`data/kap*.js` enthält die Aufgaben:

```js
AUFGABEN.push({
  "id": "p250117-7", "src": "Prüfung 17.1.2025 · Frage 7", "sec": "2.5",
  "off": 0,              // nur wenn es keine offizielle Lösung gibt
  "fam": "p190308-9",    // nur bei ähnlichen Aufgaben: gemeinsame Kennung der Gruppe
  "auch": ["10.1.2019"], // weitere Termine mit fast gleicher Aufgabe, die nicht eigens in der App steht
  "stem": "Sei $V$ ein Vektorraum …",
  "s": [                 // genau drei Aussagen
    { "t": "Aussage", "a": 1, "w": "Begründung", "h": "Tipp", "sec": "2.6" }
  ]
});
MC.push({ "id": "…", "sec": "…", "q": "Frage", "o": ["…"], "c": [0, 2], "multi": 1, "h": "Tipp", "w": "Begründung" });
```

`a` ist 1 für wahr und 0 für falsch. Der Tipp `h` gibt einen Ansatz, verrät aber nicht die Lösung. Das `sec` einer einzelnen Aussage ist optional. `c` sind die richtigen Optionen, gezählt ab 0.

Prüfungsaufgaben wiederholen sich. Aus `fam` und `auch` entsteht unter der Begründung der Hinweis „Ähnlich auch am …“. Die Prüfungssimulation nimmt nie zwei Aufgaben mit derselben `fam` und zieht Prüfungsaufgaben öfter, je öfter sie vorkamen.

`data/stoff.js` enthält das Nachschlagen: `b` Begriffe, `s` Sätze, `f` falsche Aussagen mit Gegenbeispiel.

Formeln stehen als LaTeX zwischen `$…$`; eigene Kürzel wie `\R`, `\Rang` oder `\m{1&0\\0&1}` stehen in `app.js` unter `MAKROS`. In Begründungen trennt `\n` die Absätze. Zeilen, die mit `Gegenbeispiel:`, `Merke:` oder `Achtung:` beginnen, bekommen ein fettes Stichwort.

**IDs nie ändern:** An ihnen hängt der gespeicherte Fortschritt (`localStorage`, Schlüssel `linag.v1`).

Nach jeder Änderung an Dateien in `sw.js` die Cache-Version erhöhen und neue Dateien in `FILES` eintragen.

## Fremde Bestandteile

- [KaTeX](https://katex.org) 0.19.1 (MIT), Lizenz in `katex/LICENSE`
- New Computer Modern (GUST Font License), siehe `fonts/LIZENZ.txt`
