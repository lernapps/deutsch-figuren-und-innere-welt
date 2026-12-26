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

Gebaut (Wiederholungsseiten `das-brauchst-du`, Seiten in der Reihenfolge von `chapter.yaml`):

| Ordner | Seiten | Kern der Übungen | Texte |
|---|---|---|---|
| `belege` | das-brauchst-du, zeile-waehlen, belege-pruefen, selbst-belegen | Belegsuche (zeile, aussage, pruefen), offene Aufgabe | vor-dem-auftritt |
| `konstellation` | das-brauchst-du, haupt-und-neben, schaubild, wandel | Figurenkarte, Sortieren, Figurenkonstellation (auch vorher/nachher), offene Aufgabe | konstellation-seifenkiste, konstellation-grossvater (KHM 78) |
| `charakterisierung` | direkt-indirekt, treppe, aufbau, schreiben | Sortieren, Deutungstreppe, Figurenkarte, Markieren, Schreibfahrplan, offene Aufgabe | charakterisierung-bohnen, charakterisierung-fahrradkette |
| `monolog` | das-brauchst-du, erkennen, merkmale, rueckseite, schreiben | Sortieren, Markieren, generierte Frage, Figurenkarte Rückseite, Schreibfahrplan, offene Aufgabe | monolog-kuchen, monolog-skizzenheft |
| `schildern` | das-brauchst-du, sinne, bericht-oder-schilderung, treffend, schreiben | Sinnesrad, Sortieren (Satzpaare), Schreibfahrplan, offene Aufgabe | eigene Beispielsätze in den Seiten und Daten |

## Content structure

Jede Seite außer den Wiederholungen (Nachtrag 7 der Epic-Regeln, `regeln.md`):

1. Text ohne Überschrift: Anschluss an die vorige Seite und wozu, an einer Lage des Kindes. Kein „Ich kann …“.
2. `fund`: ein Textblock mit ausgedachtem Material und eine Frage, an der das Kind den Kern selbst bemerkt. Fragetexte stellen kein Markdown dar, darum steht Material im Textblock davor.
3. Eine Erklärung als Fließtext, die den Fund erklärt, mit genau einem `**Merke: …**` am Ende. Definitionskarten nur für neue Fachwörter, Tabellen nur, wenn die Übungen darin nachschlagen. Keine zweite Box mit demselben Inhalt, keine Liste, die eine folgende Aufgabe beantwortet.
4. Übungen von leicht zu schwer; keine Rückmeldung nennt die Lösung.
5. Am Kapitelende `open-task` mit Lage, Adressat, gedrucktem Material, Checkliste mit dem Inhalt, den die Antwort an diesem Material braucht (drei bis vier Punkte, höchstens ein Formpunkt), und Musterlösung. Sie verlangt Transfer oder Urteil: nicht der Fall, den die Übungen davor schon zerlegt haben.

Wiederholungsseiten beginnen mit einem Satz Wozu. Die Beispiele verraten keine Übung.

Offene Aufgaben: `selbst-belegen` (Antwort an Mika), `wandel` (Antwort an Jonte), `treppe` (Antwort an Jaro), `charakterisierung/schreiben` (Lennart, Text `charakterisierung-fahrradkette`), `monolog/schreiben` (Kemals Monolog), `treffend` (Bildunterschrift), `schildern/schreiben` (an Milo).

Fachliche Entscheidungen: Im Schaubild je Paar ein Pfeil, die Art, um die sich die Geschichte dreht (Arten dürfen sich überschneiden, das ist Übungsstoff). Zum inneren Monolog gehören Ich-Form, Präsens, kein Redebegleitsatz, Gedanken und Gefühle; Fragen, Ausrufe, Abbrüche sind nur typisch.

## Terminology

„du“. Beobachtung, Beleg, Zeile („Z. 3“), Absatz, Figur, innere Welt. Zitate in „…“, Zeilenangabe in Klammern dahinter. Absurde Sätze nur in generierten Übungen, selten.

## Exercise patterns

Komponenten in `src/components/`, Texte über Props, Daten in `src/data/`:

- `Belegsuche` (eigene): Modi `zeile` (Zeile oder „Kein Beleg“; alle vertretbaren Zeilen gelten), `aussage` (eine richtige von vier), `pruefen` (passt / Zeile falsch / zeigt etwas anderes; `zeile` = wo das Zitat steht, `angabe` = was behauptet wird). Daten `belege-*.yaml`. Sie springt erst bei „Lösung“ zur Zeile; dafür hört sie auf das DOM-Ereignis `explainer-revealed` der Laufzeit auf `.explainer-component` (internes Ereignis, bis die Vorlage ein Prop dafür hat).
- `Figurenkonstellation` (hier zuerst gebaut, Commit 0e17101; E31 kopiert): Pfeil je Paar mit Art, Richtung nur bei verliebt und abhängig. Pfeile in den Daten dürfen `freiwillig`, `egal` (Richtung) oder `wandel` sein.
- `Deutungstreppe` (K-09, hier zuerst gebaut, Commit 619f3bb): `bauen`/`pruefen`, `stufen: 2|3|4` (hier 3). Deutung gilt nur mit Beleg.
- `Figurenkarte` (Kopie geschichten-verstehen, erweitert um Modus `innen`).
- `Sinnesrad` (eigene): Sinn je Wendung, bei zwei Sinnen gilt jeder. Rückmeldung nennt das Wort, nicht den Sinn.
- `Sortieren` + `Textbaukasten` (Kopie): generiert; mischt alle Karten, Satzpaare darum je Runde nur eine Paargruppe.
- `Schreibfahrplan` (Kopie): `schreibformen.yaml` mit charakterisierung, monolog, schilderung. Vorlagen mit „{karte}“ ohne zweiten Satzpunkt formulieren.
- `TextReader`, `MarkingExercise` (K-16, Plattform): Markiert wird durch Textauswahl, nicht durch Antippen einzelner Wörter.

Runtime-Fragen für die Pflichtübung jeder Seite.

## Figures

Treppe als Tabelle (unten Beobachtung). Schaubilder und Sinnesrad zeichnen die Komponenten selbst; keine Bilddateien.

## Sources

Eigene Texte (CC BY 4.0). Grimm, „Der alte Großvater und der Enkel“ (KHM 78, 1857, Abschrift de.wikisource; Schreibung heutig, Wörter unverändert). Amtliches Regelwerk 2024, § 79 (Zitate). „(Z. 3)“ ist Schulkonvention.

## Adding a chapter or round

1. Ordner `src/<kapitel>/` mit `chapter.yaml` und Seiten, in `src/app.yaml` eintragen. 2. Texte nach `src/texts/`, Aufgaben nach `src/data/`. 3. Komponenten nur in `src/components/`, Texte über Props. 4. `npx vp check --fix`, `npx vp test run`, `npx --no -- lernapps check`, Seite bei 360 px und 1280 px ansehen.

5. 1 bis 3 ihrer Übungen in `selfAssessment` im `chapter.yaml` aufnehmen, wie Skill `lernapps-explainer-self-assessment` sagt.

## Rules learned from mistakes

- Jede vertretbare Zeile muss gelten (abgelehnte Belege fand die Prüfung: Z. 18 „atmete tief ein“).
- Beispiele verraten keine Übung.
- Eine indirekte Aussage teilt kein Wort mit ihrer Zeile (Test in Belegsuche.test.ts).
- Rückmeldung nach „Prüfen“ nennt nie die Lösung.
- Wiederholungsseiten brauchen `recapTitles`, sonst steht die Kennung als Linktext.
- Ablenker stehen im selben Text und sind nicht abwegig.
- Auf breiten Bildschirmen zeigt die Laufzeit je Abschnitt: eine Komponente darf beim Mounten nicht scrollen wollen.
- Sortierrunden ziehen zufällig: kein Auftrag, der Paare voraussetzt. Länge und Zeitform dürfen die Antwort nicht verraten.
- Zuordnungen mit Ablenker; Mehrfachwahl mit 1 bis 3 richtigen, gestreut, ohne die Zahl zu nennen (Test in Belegsuche.test.ts).
- Deutungstreppe mit zwei Ketten: das Kind wählt zu jeder Deutung ihren Beleg; gültige Paare ergeben sich aus `kette` in den Daten.
- Eine Übung steht nie vor einem Schaubild, dessen Pfeile sie nennt.
