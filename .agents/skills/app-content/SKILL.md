---
name: app-content
description: Use for any content work in this app - researching, writing, extending, correcting or reviewing its competencies, chapters, pages, rounds, questions, exercises, figures, terms or sources. This app's own content decisions; they take precedence over the generic lernapps content skills. Load it before you change any content.
---

# Content guide of this app

## Curriculum

Kein Lehrplan: die Lernlandkarte Deutsch gibt die Reihenfolge (deutsch.json). Vorlage: Issue lernapps/apps#1496 (Spiegel in `lernapps/app-templates`, Branch `konzepte/deutsch`, `docs/konzepte/epic/issues/1496.md`) und die gemeinsamen Regeln dort (`regeln.md`). Keine Klassenstufe in Texten der App.

## Competencies

| Kapitel (Ordner) | Baustein | Ich kann … |
|---|---|---|
| `belege` | textbelege-angeben | eine Aussage über einen Text mit einer Textstelle und Zeilenangabe belegen. |
| `konstellation` | figurenkonstellation | die Beziehungen zwischen den Figuren in einem Schaubild darstellen und erklären. |
| `charakterisierung` | figur-charakterisieren | eine literarische Figur mit Belegen charakterisieren. |
| `monolog` | innerer-monolog | zu einer Figur einen inneren Monolog schreiben. |
| `schildern` | schildern | eine Situation oder Stimmung mit Sinneseindrücken anschaulich schildern. |

Gebaut: `belege/zeile-waehlen` (Musterseite), Übungen `zeile-woertlich`, `zeile-indirekt`, `zeile-gemischt`, `aussage-waehlen`, `beleg-begriff`.

## Content structure

Seite: `einstieg` (Ich-Satz, Modell als Treppe), `beispiel` (richtig und falsch belegt, typischer Fehler), `uebung` (von wörtlich über indirekt zu „kein Beleg“, dann umgekehrt, dann eine Frage). Das Kapitel endet mit einer offenen Aufgabe (`open-task`) mit Checkliste und Musterlösung. Jedes Kapitel beginnt mit einer Wiederholung (`recap`), wo eine Voraussetzung von außen kommt. Beispiele nutzen Aussagen, die in keiner Übung vorkommen.

## Terminology

„du“. Beobachtung, Beleg, Zeile („Z. 3“), Absatz, Figur, innere Welt. Zitate in „…“, Zeilenangabe in Klammern dahinter. Absurde Sätze nur in generierten Übungen, selten.

## Exercise patterns

- Belegsuche (`src/components/Belegsuche.*`, eigene Komponente): Modi `zeile` (Zeile oder „Kein Beleg“; alle vertretbaren Zeilen gelten), `aussage` (eine richtige von vier, Ablenker aus demselben Text), `pruefen` (passt / Zeile falsch / zeigt etwas anderes). Daten `src/data/belege-*.yaml`, Text `src/texts/*.md`. Beispiel: `belege/zeile-waehlen`, `zeile-indirekt`.
- Runtime-Fragen für die Pflichtübung jeder Seite.

## Figures

Treppe als Tabelle (unten Beobachtung). Keine Bilder bisher.

## Sources

Eigene Texte (CC BY 4.0). Amtliches Regelwerk 2024, § 79 (Zitate). „(Z. 3)“ ist Schulkonvention.

## Adding a chapter or round

1. Ordner `src/<kapitel>/` mit `chapter.yaml` und Seiten, in `src/app.yaml` eintragen. 2. Texte nach `src/texts/`, Aufgaben nach `src/data/`. 3. Komponenten nur in `src/components/`, Texte über Props. 4. `npx vp check --fix`, `npx vp test run`, `npx --no -- lernapps check`, Seite bei 360 px und 1280 px ansehen.

## Rules learned from mistakes

- Jede vertretbare Zeile muss gelten (abgelehnte Belege fand die Prüfung: Z. 18 „atmete tief ein“).
- Beispiele verraten keine Übung.
- Ablenker stehen im selben Text und sind nicht abwegig.
- Auf breiten Bildschirmen zeigt die Laufzeit je Abschnitt: eine Komponente darf beim Mounten nicht scrollen wollen.
