---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks. Never change a key or a value by hand.
# Archetype, as in the app's first plan. Allowed values: explainer, interactive, quiz.
archetype: explainer
# Current phase. Allowed values: explore, plan, code, commit.
phase: commit
# prePushFailures: failed pre-push runs of this increment, written by the hook.
prePushFailures: 0
# failedChecks: failed rules and runs, written by lernapps check and the hooks.
failedChecks: { checks-pass: 1 }
---

# Increment: ueberarbeitung

<!--
For you, the assistant. One increment of a published app: new competencies, chapters, pages, rounds, questions, or a
correction. The process is in AGENTS.md; this plan holds the method.
- `npx --no -- lernapps plan next` prints the task to do now, `plan done` ticks it and prints the next one.
- You write only below Goal, Key decisions, Notes, Answers, Content method and Retrospective, in the creator's
  language. Delete the comment of a section once the section is filled.
- The first version's decisions stand: archetype, content method, content guide. Never change an earlier plan.
- Work on the branch `increment/<NN>-<short name>`. Until Commit everything is local: push nothing.
-->

*Started 2026-12-26. Explore, Plan, Code, Commit.*

## Goal

Kinder verstehen auf jeder Seite, wozu sie da ist, und lösen am Kapitelende eine offene Aufgabe mit Lage, Adressat und Material, die sie an einer inhaltlichen Checkliste prüfen können (Nachtrag 7).

## Key decisions

- Branch `ueberarbeitung` statt `increment/…`: Vorgabe der Orchestrator-Session. Kein Push auf `main`.
- Updater-PR #3 (nur Skills und skills-lock, CI grün) als eigener Commit übernommen.
- Keine neuen Komponenten; `SchreibfahrplanAnzeige` fällt weg, weil sie die Fahrplan-Aufgabe vorwegnimmt.

## Notes

Keine neuen Bausteine, keine neuen Sachfakten: geprüfte Texte und Quellen bleiben. Gelesen: Nachtrag 7 (regeln.md), Überarbeitungsauftrag, Vorbild Kapitel „Wandel“ (Branch work von deutsch-sprache-und-wirkung), alle 21 Seiten, Inhaltsleitfaden, Plan 01. Neue Texte sind ausgedacht.

Bestand (alle Seiten beginnen mit „Ich kann …“ oder einer Regel, keine mit einem Fund):

| Kapitel | Mängel | Offene Aufgabe neu (Lage, Adressat, Material) |
|---|---|---|
| Belege | Regel und Treppe vor dem Fund | jemand aus der Theatergruppe behauptet „Nele war genervt“: mit Belegen antworten |
| Konstellation | Regeltabellen; Beziehungsarten überlappen, ohne dass es Thema ist | Behauptung im Klassenchat zum Märchen richtigstellen (vorher, Wendepunkt, nachher) |
| Charakterisierung | Definitionen, Tabelle und Fehlerbox doppelt; erfundene Titel „aus dieser App“, die es nicht gibt | Treppe: Jaros Urteil über Herrn Wenzel prüfen; Schluss: neuer Text „Die Fahrradkette“, Figur, die andere „Angeber“ nennen |
| Monolog | dreifache Boxen; „sprunghaft“ mal Pflicht, mal nicht; Stationentabelle verrät die Aufgabe | Kemals Monolog (andere Sicht, anderes Wissen) für eine Lesung |
| Schildern | Merkboxen doppelt; Anzeige verrät den Fahrplan; Aufgaben ohne Material | Bildunterschrift aus Notizen; Staffelstart für einen Freund aus eigenen Notizen (Unwichtiges weglassen) |

Je Seite: Anschluss und Wozu im ersten Absatz, Fund zum Selbstbemerken (als Frage mit Rückmeldung), eine Erklärung im Fließtext mit höchstens einem Merksatz, Definition nur für ein neues Wort, bestehende Übungen bleiben. Kategorien: je Pfeil eine Art, die in der Geschichte zählt (Überlappung wird Übung); im Monolog sind Ich-Form, Präsens, kein Begleitsatz und „Gedanken statt Aufzählung“ Pflicht, Sprünge nur typisch.

## Explore

<!--
- All content questions belong here; Plan maps the answers onto the app. Ask; write no code.
- Skip what earlier answers or the app already tell. At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Read the README of the archetype's template (its path is in skill `lernapps-app`): what the app can do now.
      Tell the creator what is new, if it matters for this increment.
- [x] Load the content guide `.agents/skills/app-content/SKILL.md` and read the earlier plans in `.vibe/plans/`: what
      the app teaches, how its content is made, what is open.
- [x] (skipped: Auftrag, Zielgruppe und Umfang stehen in der Überarbeitungsanweisung und Nachtrag 7) Interview, one topic per question, the creator's words under "Answers": which competencies, chapters or rounds,
      for which school years; hurdles and examples; the amount; any change of look and feel or of terms. No answer:
      ask once more, then write your assumption with "(guess)".
- [x] Load skill `lernapps-content-research`. Research what the content guide does not cover. Write under "Notes":
      the new competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" the didactic approach per competency and the scope (in, out, data range).
- [x] (skipped: kein neuer Aufgabentyp, keine neue Komponente) The increment needs a kind of content the guide does not cover (a new page structure, screen, component or kind
      of exercise): load skills `lernapps-explainer-design` and `lernapps-exercise-patterns`. Else skip this task.
- [x] **Checkpoint:** research. Show in plain words: the new competencies by chapter, the didactic approach, the
      scope, every "(guess)", the sources and what is unchecked. Stop and wait. Changes: change them, then ask again.
      Creator: Orchestrator: Ja zu Recherche und Plan. Updater-Commit darf drin bleiben, im PR nennen. Bei Kemal anderes Wissen, keine an den Namen geknüpfte Eigenschaft.

### Answers

<!-- The creator's answers, in their words, one bullet each. -->

## Plan

<!--
- Map the new content onto the app with the guide's patterns. The creator confirms the plan in one read.
- After the yes you work on your own.
-->

### Tasks

- [x] Load skill `lernapps-content-growth`. Add the tasks of Code as slices, one per competency, in the guide's
      order, one call each: `npx --no -- lernapps plan add --at slices "<task>"`. Say in each which sub-agent may
      write it in parallel, if any.
- [x] Write "Content method": the guide's patterns, figures and components per slice. Anything new: map it as skill
      `lernapps-explainer-design` says, and say why the guide's patterns do not fit.
- [x] (skipped: keine neue Komponente, keine neue interaktive Übung) Draw a sketch of each new component or interactive exercise, in `.vibe/sketches/`.
- [x] Show the creator, short: goal, new competencies by chapter, slices; in plain words what learners see and do and
      what is new. At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Orchestrator: Ja zu Recherche und Plan. Weiter bis Fertig ohne Zwischenstopp.

### Content method

Muster wie in Plan 01 und im Inhaltsleitfaden; neu nur der Seitenaufbau nach Nachtrag 7 (Anschluss und Wozu, Fund, Erklärung, Merksatz, Üben, offene Aufgabe mit Lage und Material). Musterseite: `belege/zeile-waehlen`.
<!-- An explainer: per figure, model and component its learning action in two to four sentences
(`explainer-representation-explained`); per page its prerequisites the app does not practise, and which get a recap
page, which a link. -->

## Code

<!--
- Build locally on the branch, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
- What you cannot decide: choose, write it under "Key decisions" with "(guess)", go on.
- The creator asks for a change: say your reading in one sentence first.
-->

### Tasks

- [x] (skipped: Branch ueberarbeitung besteht schon (Vorgabe der Orchestrator-Session)) `git switch -c increment/<NN>-<short name>` from `main`. Commit this plan on it.
- [x] (skipped: Tooling-Updates laufen getrennt) Load skill `lernapps-cli`. Update the app as its section "Update" says. Commit the update alone and fix its
      findings before any content. The update replaces the `lernapps-*` skills: read again those you use.
- [x] Load skill `lernapps-explainer` and the content guide.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool, each reference that "Read when" of
      skill `lernapps-explainer` names for this app's content.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Kapitel Textbelege nach Nachtrag 7 (Musterseite zeile-waehlen, dann belege-pruefen, selbst-belegen, Wiederholung); ich selbst
- [x] Kapitel Figurenkonstellation nach Nachtrag 7, Überlappung der Beziehungsarten als Übung, neue offene Aufgabe; ich selbst
- [x] Kapitel Charakterisierung nach Nachtrag 7, erfundene Titel ersetzen, Text Die Fahrradkette, neue offene Aufgaben; ich selbst
- [x] Kapitel Innerer Monolog nach Nachtrag 7, Merkmale trennen (Pflicht, typisch), Kemals Monolog; ich selbst
- [x] Kapitel Schildern nach Nachtrag 7, Anzeige entfernen, offene Aufgaben mit Notizen als Material; ich selbst
<!-- tasks: slices (5 added): one per competency, as written in Plan -->
- [x] (skipped: Kind- und Fachsicht prüft zuletzt der Fable-Prüfer (Überarbeitungsauftrag Schritt 6) auf allen geänderten Seiten) A new pattern: load skill `lernapps-learner-check`, do its learner check on the page. Fix what it finds.
- [x] (skipped: Fable-Prüfer nach der Vorschau (Überarbeitungsauftrag Schritt 6) deckt Kind- und Fachsicht ab) Do the learner check of skill `lernapps-learner-check` on each new or changed chapter or round, with its
      whole-app brief. Fix what it finds.
- [x] (skipped: Fable-Prüfer nach der Vorschau (Überarbeitungsauftrag Schritt 6) deckt Kind- und Fachsicht ab) A new pattern: do the subject check of skill `lernapps-learner-check` on the page. Fix what it finds.
- [x] **Checkpoint:** the pattern page, after the first slice. Show it to the creator. A new pattern: ask whether
      the others may follow it, and wait.
      Creator: Orchestrator: Weiter bis Fertig ohne Zwischenstopp.
- [x] Update the content guide so that it describes the app as it is now (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] Look at every changed screen, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.

## Commit

<!--
- Publish with the creator's yes. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
-->

### Tasks

- [x] If pages or exercises changed, load skill `lernapps-explainer-self-assessment` and update the self-assessment
      as it says. Commit.
- [x] Load skill `lernapps-github`. Push the branch, open the preview pull request and see its checks to green, as it
      says.
- [x] **Checkpoint:** publish. Show what the increment adds and the preview link. Ask whether it may go online. Stop
      and wait for the yes.
      Creator: Creator, weitergegeben: guck Dir die PRs an und merge, wenn es für Dich schlüssig ist. Orchestrator: Gemergt (PR #4).
- [x] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says: the pull request squash-merged into
      `main`, the run of `Pages` watched to its end.
- [x] Open the address the job `deploy` printed and confirm the new content. Never use a derived address.
- [x] (skipped: Eintrag unverändert) The app is listed and its entry changes (school years, summary): load skill `lernapps-listing` and write the
      changed entry. Else skip this task.
- [x] Fill the retrospective.
- [x] (skipped: Eintrag unverändert) Commit this plan on `main` and push it. A push of only `.vibe/` publishes nothing.
- [x] The entry changed: open the pull request to the catalog as skill `lernapps-listing` says, without asking first,
      and see it to "bestanden". Else skip this task: `npx --no -- lernapps plan skip "entry unchanged"`.
- [x] **Checkpoint:** list. Tell the creator the result: the pull request and its result, or, when the entry did not
      change, that the catalog takes over the app by itself. Tick it with their reply.
      Creator: Orchestrator: Leg noch Checkpoint und Rückschau als kleinen PR an, dann bist du fertig.
- [x] If the plan changed since its last push, commit it on `main` and push again.

## Retrospective

<!-- At the end of Commit. Facts, short, no names. Read by review and evals. -->

### Phases reached

Commit; bestätigt: Recherche, Plan, Veröffentlichen. Fable-Prüfung eingearbeitet, PR #4 von der Orchestrator-Session gemergt, neuer Stand unter der Adresse der App geprüft.

### Creator turns after the plan

Keine eigenen; Freigaben und Antworten kamen über die Orchestrator-Session.

### Where I had to guess

- Fragetexte stellen kein Markdown dar: erst in der Vorschau bemerkt, Material steht nun in Textblöcken davor.
- Wiederholungsseite für das Kapitel Charakterisierung (Vorschlag der Prüfung) nicht ergänzt: nicht Teil von Nachtrag 7, von der Orchestrator-Session bestätigt.
- Keine eigenen Kind- und Fachprüfer vor der Fable-Prüfung; diese deckte beides ab. Nach den Korrekturen keine zweite Prüfung.
