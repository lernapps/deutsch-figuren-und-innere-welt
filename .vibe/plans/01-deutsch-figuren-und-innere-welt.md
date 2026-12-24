---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks: never change a key or a value by hand.
archetype: explainer
phase: commit
prePushFailures: 2
failedChecks: { checks-pass: 4 }
---

# Plan: deutsch-figuren-und-innere-welt, first version

<!--
For you, the assistant. The process is in AGENTS.md; this plan holds the method.
- You write only below Goal, Key decisions, Notes, Answers, Entry draft, Content method and Retrospective, in the
  creator's language. Delete the comment of a section once the section is filled.
- Work on the branch `work`, locally: push nothing before Commit.
-->

*Started 2026-12-24. Explore, Plan, Code, Commit.*

## Goal

<!-- 1–2 sentences: what learners do, what they learn. -->

Kinder zeigen mit Belegen aus dem Text, wie eine Figur ist, mit wem sie verbunden ist und was in ihr vorgeht, und schreiben selbst aus ihrem Inneren heraus (Issue lernapps/apps#1496).

## Key decisions

<!-- One line each: decision and reason. Archetype first. Your own choice without the creator: mark "(guess)". -->

- Archetyp: Explainer, Format 2, Einheiten-App (`subject: deutsch`). Vorgabe des Issues: Erklärseiten mit Übungen und Komponenten.
- Texte: eigene, zusammenhängende Erzählungen, dazu Grimm „Der alte Großvater und der Enkel“ (KHM 78, gemeinfrei). Vom Orchestrator bestätigt.
- `scope` je Seite: die App hat offene Aufgaben, der Tutor braucht Grenzen.
- Belegsuche eigene Komponente, weil K-16 `markingExercise` und TextMarker „Aussage ↔ Zeile, auch kein Beleg“ nicht abdecken.
- K-09 Deutungstreppe wird hier zuerst gebaut; `Figurenkonstellation` ist eine eigene Komponente. Vom Orchestrator bestätigt.
- Rückseite „innere Welt“: „Ziele“ ist der Plan, den die Figur jetzt verfolgt; „Wünsche“ (vorn) ist allgemein. Vom Orchestrator bestätigt.

## Notes

<!-- Strand or subject, competencies by chapter (ids), didactic approach, scope, sources and licences, open questions. -->

Einheit Deutsch, Stränge `texte-medien` (Kapitel 1–4) und `schreiben` (Kapitel 5). Bausteine laut Karte (deutsch.json, 2026-12-24), alle noch ohne App:

| Kapitel | Baustein | Setzt voraus (Wiederholung) | Wie die Kinder dahin kommen | Fehlvorstellung, die die Rückmeldung trifft |
|---|---|---|---|---|
| 1 Textbelege | textbelege-angeben | kernaussagen-wiedergeben | Zeile zur Aussage suchen, dann Aussage zur Zeile, dann falsche Belege aussortieren, dann selbst zitieren | „Das steht da“, obwohl man es nur schließt; Zeile zeigt etwas anderes |
| 2 Figurenkonstellation | figurenkonstellation | figuren-untersuchen | Haupt- und Nebenfigur, Pfeile mit Art und Richtung, vorher/nachher | Beziehung aus dem Gefühl statt aus dem Tun; Richtung vertauscht |
| 3 Charakterisierung | figur-charakterisieren | textbelege-angeben (Kapitel 1), figuren-untersuchen | direkt/indirekt, Treppe mit drei Stufen, Aufbau, selbst schreiben | Deutung als Beobachtung ausgegeben; Eigenschaft ohne Beleg; Nacherzählung |
| 4 Innerer Monolog | innerer-monolog | fortsetzen-und-umschreiben | Monolog/Bericht/Rede trennen, Merkmale markieren, Rückseite füllen, schreiben | Er-Form, Präteritum, „sagte sie“, Gedanken, die die Figur nicht haben kann |
| 5 Schildern | schildern | spannend-erzaehlen | Sinne zuordnen, Bericht/Schilderung, treffende Wörter und Vergleich, schreiben | Handlung aufzählen statt miterleben lassen; nur Sehen; blasse Wörter |

Umfang: die fünf Bausteine. Nicht drin: Zitierregeln mit Auslassung (E28), Deutungshypothese (E30), Erzähler und Erzählform als Mittel (E22). Sprache: nur Deutsch.

Quellen: Lernlandkarte Deutsch; Amtliches Regelwerk 2024, § 79 (Zitat in Anführungszeichen; Satzzeichen des Trägersatzes nach dem schließenden Zeichen), geöffnet 2026-12-24. „(Z. 4)“ ist Schulkonvention, keine Regel des Regelwerks. Issue, Regeln und Überblick aus dem Spiegel auf `konzepte/deutsch` gelesen; GitHub-Stand ungeprüft.

## Explore

<!--
- Find out what the app teaches, for whom, how much and how it looks. Ask; write no code, run no `create`.
- An answer counts only in the creator's words under "Answers". At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Check the start: the folder `.agents/skills/lernapps-app` exists (else stop and tell the creator that the folder
      was not started with `init`), and `git branch --show-current` prints `work` (else `git switch -c work`).
- [x] Load skill `lernapps-app`. Tell the creator in two sentences what a lernapps app is and where it will live,
      and that you do the technical part (GitHub) at the end.
- [x] Interview: ask the topics "Goal" and "Learners" of "Answers".
- [x] Load skill `lernapps-map-assignment` and do what it says: the map's competencies under "Notes", or its
      assignment. A subject without a map: skip this task and say so.
- [x] Load skill `lernapps-exercise-patterns` and read its reference for the subject. Note under "Notes" how learners
      will practise what the goal names.
- [x] Choose the archetype as skill `lernapps-app` says. Write it and its reason under "Key decisions".
- [x] Run `npx --no -- lernapps skills --archetype <name>` with the chosen archetype. It installs the archetype's
      skills and adds the archetype's tasks to this plan.
- [x] Load skill `lernapps-explainer-design`. An explainer has the look of the runtime: write "fixed by the
      archetype" under the topic "Look and feel" of "Answers".
- [x] Interview: ask every other topic of "Answers", in order. Leave out only a topic that an answer of the creator
      already covers, and note which answer. A topic nobody answered is asked once before you write an assumption
      with "(guess)".
- [x] Load skill `lernapps-content-research` and research as it says. Write under "Notes": the strand or subject, the
      competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" which competency goes on which page and which pages form a chapter, as "Map the content" of
      skill `lernapps-explainer-design` says. Per page, name the prerequisites the app does not practise.
- [x] Write under "Notes", one line per competency: how learners get there (they derive it, they do not only read it
      off), and which misconception the feedback catches.
- [x] Write under "Notes" the scope: what is in, what is out and why, the data range (for example "all main-group
      elements", never a silent "1–20"), the languages.
- [x] **Checkpoint:** research. Show in plain words: the strand or why none, the competencies by chapter, the didactic
      approach, the scope, every "(guess)", the sources and what is unchecked, the archetype and its reason. Stop and
      wait. Changes: change them, then ask again.
      Creator: Orchestrator 2026-12-24: Ja zu allen drei Punkten (Ziele/Wünsche, Figurenkonstellation eigene Komponente, Deutungstreppe zuerst hier). Eigene Texte sind gut. Weiter mit dem Plan.

### Answers

<!-- The interview: per topic the creator's answer, in their words. Keep the topics. -->

Aus Issue #1496 und den gemeinsamen Regeln (kein eigenes Interview; der Orchestrator antwortet fachlich und didaktisch).

- Goal: „Ich zeige mit Belegen aus dem Text, wie eine Figur ist, mit wem sie verbunden ist und was in ihr vorgeht, und ich schreibe selbst aus ihrem Inneren heraus.“
- Learners: Deutsch als Muttersprache, Richtstufe 7-8 (nur intern), Figurenkarte aus früheren Jahren bekannt.
- Model and focus: die Apps aus Welle 1 und „Geschichten verstehen“; Übungen von leicht zu schwer, offene Aufgabe am Ende.
- Hurdles: siehe Tabelle unter „Notes“.
- Content: ich, aus eigenen und gemeinfreien Texten.
- Amount: fünf Bausteine, fünf Kapitel.
- Languages: nur Deutsch.
- Look and feel: ruhig wie ein Arbeitsblatt (Explainer).
- Terms: Figurenkarte, innere Welt, Beleg, Treppe, Figurenkonstellation, innerer Monolog, Schilderung.
- Finding the app: (guess) „Charakterisierung üben“, „innerer Monolog“, „Textbelege“, „Schildern“.

### Prüfungen der fertigen App (2026-12-24)

- Gesamt-App aus Sicht eines Kindes (eigener Prüf-Agent, 360 und 1280 px, mit Tastatur) und fachlich Deutsch (eigener Prüf-Agent). Behoben: Text steht im selben Abschnitt wie die Aufgabe; Rückmeldungen nennen die Lösung nicht; Beispiele nehmen keine Übung vorweg; Zeitform verrät Bericht oder Schilderung nicht; nähere Ablenker; Mira der Seifenkiste heißt Rosa; Zitat- und Sprachfehler.
- Nicht behoben (bekannt): Deutungstreppe und Schreibfahrplan sind teils an der Satzform erratbar; „Text markieren“ nennt fehlende Stellen nach Zeilenbereich (Plattform); Tastaturfokus springt bei Kartenaufgaben nicht zu den Feldern (kopierte Komponenten).
- Ungeprüft: Screenreader, echtes Touch-Gerät, Dunkelmodus, Drucken, KI-Tutor.
- Fable-Prüfung: Übungen passen zum Inhalt (zwei Lücken), Didaktik gut, offene Aufgaben am Ende; drei Übungen waren an der Form lösbar. Behoben, danach Kind- und Fachprüfung erneut über die geänderten Seiten und deren Funde behoben.
- Nach Fable offen: Wandel-Schaubild (Beziehungsarten passen beim Märchen nur mit Erklärung); Funde 3.8, 3.9, 3.11 nicht geändert.
- Auf Wunsch der Orchestrator-Session: Mehrfachwahl mit 1 bis 3 richtigen (Test über alle), Deutungstreppe prüft bei zwei Ketten die Zuordnung Beleg zu Deutung, dazu eine offene eigene Deutung mit Musterlösung.

## Plan

<!--
- Map the confirmed content onto the archetype. No new content questions: a gap in the content goes back to Explore.
- The creator confirms the plan in one read.
-->

### Tasks

- [x] Map the content as "Map the content" of skill `lernapps-explainer-design` says, and write the result under
      "Content method".
- [x] Choose a pattern per competency as skill `lernapps-exercise-patterns` says, and add it to "Content method".
- [x] Add to "Content method" one line per page, as "Engagement" of skill `lernapps-explainer-design` says: the
      opening task, the change of activity, the reward, the story.
- [x] Add the tasks of Code, each one a piece of work that ends in a commit. First the pattern: one complete page or
      screen, `npx --no -- lernapps plan add --at pattern "<task>"`. Then the others, one call each:
      `npx --no -- lernapps plan add --at pages "<task>"`. Each task says what it builds and what it shows.
- [x] Draw a sketch of each screen, component or interactive exercise: a static SVG or image, or the steps with what
      learners see after each. Keep the files in `.vibe/sketches/`.
- [x] Show the creator, short: goal, competencies by chapter, the Code tasks, the sketches, and the content method in
      plain words (what learners see and do, what the app cannot do). At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Orchestrator: Ja zum Plan, und ja zur Abweichung (Sprung zur richtigen Zeile erst bei Lösung zeigen).

### Content method

<!-- One line each: the patterns and where; the figures and how they are made; the data files; each component, what it
checks and what it cannot; how a later agent adds a chapter. It becomes the content guide in Code. -->

Seiten (ohne Wiederholungen: jede mit Pflichtfrage der Runtime; Kapitel enden mit offener Aufgabe mit Checkliste und Musterlösung):

1. `belege`: recap Kernaussagen · `zeile-waehlen` (Aussage → Zeile, dann Zeile → Aussage) · `belege-pruefen` (falsche Zeile, falsche Stelle, nur geschlossen) · `selbst-belegen` (Zitat in „…“ mit „(Z. …)“; offene Aufgabe).
2. `konstellation`: recap Figurenkarte · `haupt-und-neben` · `schaubild` (Pfeile mit Art und Richtung) · `wandel` (Grimm KHM 78: vorher/nachher; in drei Sätzen erklären).
3. `charakterisieren`: `direkt-indirekt` · `treppe` (Deutungstreppe, 3 Stufen) · `aufbau` (Teile ordnen, Schreibfahrplan) · `schreiben`.
4. `monolog`: recap Fortsetzen · `erkennen` (Monolog, Bericht, Rede) · `merkmale` (markieren, K-16) · `rueckseite` (Figurenkarte Rückseite) · `schreiben`.
5. `schildern`: recap Spannend erzählen · `sinne` (Sinnesrad) · `bericht-oder-schilderung` · `treffend` (Wörter, Vergleich) · `schreiben`.

Komponenten:

| Komponente | Herkunft | prüft / kann nicht |
|---|---|---|
| `Figurenkarte` | Kopie geschichten-verstehen (work), neu: Modus `innen` (Rückseite) | Feld je Stelle |
| `Figurenkonstellation` | neu (E31 kopiert) | Paare, Art, Richtung; `reason` nennt die Frage zur Stelle |
| `Deutungstreppe` | neu, K-09 mit 4 Stufen, `bauen` und `pruefen`, `stufen` | Stufe je Baustein; ob die Deutung die beste ist, nicht |
| `Belegsuche` | neu, eigene Komponente | Zeile(n) zur Aussage, Aussage zur Zeile, gemischt, alle zulässigen Zeilen |
| `Sinnesrad` | neu, eigene Komponente | Sinn je Wendung, bei zwei Sinnen beide |
| `Sortieren` + `Textbaukasten` | Kopie geschichten-verstehen (work; Kern E10) | Fach je Karte; direkt/indirekt, Monolog/Bericht/Rede, Bericht/Schilderung |
| `Schreibfahrplan(+Anzeige)` | Kopie vortragen-und-szenen-spielen (work) | Station je Karte; Checklisten Charakterisierung, Monolog, Schilderung |
| `TextReader`, `MarkingExercise` | Kopie maerchen (work); Plattform K-16 | markierte Stellen |

Daten in `src/data/*.yaml`, Texte in `src/texts/*.md` (feste Zeilen). Freie Texte der Kinder prüft die App nicht; dafür Checkliste und Musterlösung. Neues Kapitel: Ordner unter `src/`, Daten ergänzen, in `app.yaml` eintragen.

Musterseite: `belege/zeile-waehlen`.
<!-- An explainer: per figure, model and component its learning action in two to four sentences
(`explainer-representation-explained`); per page its prerequisites the app does not practise, and which get a recap
page, which a link. -->

## Code

<!--
- Build the app, locally on `work`, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
-->

### Tasks

- [x] Load skill `lernapps-cli`. Create the app as its section "Create" says:
      `npx --no -- lernapps create --archetype explainer`.
- [x] Fill the content guide `.agents/skills/app-content/SKILL.md` from "Notes" and "Content method": every heading,
      no "FILL IN" left. Commit it before any content.
- [x] Load skill `lernapps-explainer`.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool, each reference that "Read when" of
      skill `lernapps-explainer` names for this app's content.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Musterseite belege/zeile-waehlen mit Komponente Belegsuche (Text mit Zeilennummern, Aussage zu Zeile und Zeile zu Aussage), app.yaml und Kapitel Textbelege
<!-- tasks: pattern (1 added): the one page or screen that is the pattern for the others -->
- [x] Load skill `lernapps-learner-check` and do its learner check on the pattern page. Fix what it finds.
- [x] Do the subject check of skill `lernapps-learner-check` on the pattern page. Fix what it finds.
- [x] **Checkpoint:** the pattern page. Show the creator the page and ask whether the others may follow it. Stop
      and wait. A change: change the pattern first.
      Creator: Orchestrator: Ja, die anderen Seiten folgen diesem Muster. In der zweiten Runde soll kein Wort der Aussage in der Zeile vorkommen; das DOM-Ereignis im Content-Guide nennen.
- [x] Kapitel 1 Textbelege: recap, belege-pruefen, selbst-belegen
- [x] Kapitel 2 Figurenkonstellation: Komponente Figurenkonstellation und 4 Seiten
- [x] Kapitel 3 Charakterisierung: Deutungstreppe (K-09), Sortieren, Schreibfahrplan und 4 Seiten
- [x] Kapitel 4 Innerer Monolog: Figurenkarte mit Rückseite, Markieren und 5 Seiten
- [x] Kapitel 5 Schildern: Sinnesrad und 5 Seiten
<!-- tasks: pages (5 added): the other pages or screens, after the pattern -->
- [x] Update the content guide so that it describes the app as built (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] Look at every screen and state, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.
      Compare each with its sketch.
- [x] Do the whole-app check of skill `lernapps-learner-check`. Fix what it finds; write under "Notes" what.
- [x] Do the subject check of skill `lernapps-learner-check` on all pages. Fix what it finds; write under "Notes" what.

## Commit

<!--
- Put the app on GitHub, publish it with the creator's yes, then list it. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
- The creator asked to stop before publishing (a trial): stop here and say so.
-->

### Tasks

- [x] Load skill `lernapps-explainer-self-assessment`. Add the self-assessment as it says, or write under "Key
      decisions" why the app has none. Commit.
- [x] Load skill `lernapps-github`. Set up the repository and Pages as it says.
- [x] Push `work`, open the preview pull request and see its checks to green, as skill `lernapps-github` says.
- [x] **Checkpoint:** publish. Show what the app does and the preview link from the comment "Vorschau der App". Ask
      whether it may go online. Stop and wait for the yes.
      Creator: Alles darf nach den letzten Überarbeitungen nach Fable Review Live gehen
- [ ] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says, and confirm at the address it names that
      the app shows.
- [ ] Load skill `lernapps-listing`. Write the entry under "Entry draft" as it says, with the creator's answer to
      "Finding the app".
- [ ] Fill the retrospective.
- [ ] Commit this plan on `main` and push it: the listing check and the review read it there.
- [ ] **Checkpoint:** list. Open the listing pull request as skill `lernapps-listing` says, without asking first: the
      pull request is the review. See it to "bestanden", then show the creator the pull request and its result.
- [ ] If the plan changed since its last push, commit it on `main` and push again.

### Entry draft

<!-- YAML valid against the entry schema the listing skill names. Only known values, never invented. -->

```yaml
```

## Retrospective

<!-- At the end of Commit, before the listing pull request. Facts, short, no names. Read by review and evals. -->

### Phases reached

<!-- Last phase completed, checkpoints passed. E.g. "commit; confirmed, published". -->

Commit. Bestätigt: Recherche, Plan, Musterseite, Veröffentlichen. Offen: Adresse der veröffentlichten App prüfen, Eintrag in die Übersicht.

### Creator turns after the plan

<!-- Number of creator messages after the confirmation, topic of each. Target: at most 3. -->

Eine, weitergegeben über die Orchestrator-Session: Freigabe zum Veröffentlichen nach den Überarbeitungen aus der Fable-Prüfung. Die Antworten an den übrigen Checkpoints kamen von der Orchestrator-Session.

### Where I had to guess

<!-- Each gap in plan, skills, messages or answers, and your choice. "None" if none. -->

- Kein eigenes Interview: „Finding the app“ aus dem Issue abgeleitet (guess).
- Deutungstreppe (K-09) ohne Vorlage zuerst gebaut; die Zuordnung Beleg zu Deutung kam erst auf Rückmeldung dazu.
- Beziehungsarten beim Grimm-Märchen: die sechs vorgesehenen Arten behalten und im Text erklärt, keine neue Art.
