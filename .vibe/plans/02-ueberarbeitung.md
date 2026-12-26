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
failedChecks: {}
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

Kinder sagen nach jeder Seite, wozu sie da war und wie ihre Teile zusammenhängen, und prüfen ihre offene Antwort an einer Checkliste mit Inhalt (Nachtrag 7).

## Key decisions

- Branch `ueberarbeitung` statt `increment/02-…`: Vorgabe des Auftrags.
- Die Checkpoints beantwortet der Orchestrator an Stelle des Creators (Auftrag).
- Aufbau, Bausteine, Komponenten und geprüfte Texte bleiben; keine neuen Sachfakten, neues Material ist ausgedacht.
- Die Figur im Keks-Text heißt Moritz statt Malik: kein Name, der mit dem Fehlverhalten ein Klischee bedient.

## Notes

### Bestand (14 Seiten)
13 Seiten werden umgebaut, die Wiederholung `tagebuch/kernaussagen` bekommt nur einen neuen ersten Absatz. Überall: erster Absatz „Ich kann …“ ohne Anschluss und Wozu; offene Aufgaben mit formaler Checkliste.
- `text`: Text, Definition, Beispiel und Merke wiederholen sich. `formen`: Definitionen plus Merke.
- `handlung`: Hinweise nennen das Signal; Text plus Merke doppelt. `figuren`: Feldliste plus Merke; offene Aufgabe ohne Material.
- `buch`: Erklärung nur als Merke-Box. `tagebuch`: Tabelle plus Merke; eine Zuordnung zeigt die Lösung in Klammern.

### Umbau je Seite (Aufbau: Anschluss und Wozu · Fund · eine Erklärung, höchstens ein Merksatz · Üben · offene Aufgabe)
| Seite | Offene Aufgabe: Lage, Adressat, Material |
|---|---|
| Erfunden oder wirklich | Freund will einen gemischten Text über die Regentonne im Schulgarten als Bericht in die Schülerzeitung setzen |
| Was will der Text | Aylin zeigt drei Zettel zum Flohmarkt; keiner lädt ein: zuordnen und Einladung schreiben |
| Drei Formen | Ben gibt eine Erzählung als Theaterstück ab: erklären und umschreiben |
| Handlungstreppe | Mikas durcheinander erzählte Hamster-Nachricht in Reihenfolge bringen, Höhepunkt begründen |
| Ort, Zeit, Figuren | Zeichnerin braucht Ort, Zeit, Hauptfigur zu einem Anfang, je mit Hinweis |
| Figurenkarte | Karte für den Leseclub zu einer gedruckten Geschichte |
| Eigenschaft und Wunsch | Lea hält eine Figur nach einem Satz für unfreundlich: antworten |
| Verhalten bewerten | Antwort auf „Moritz ist einfach gemein“ mit Urteil, Grund, Beleg |
| Buch 1–3 | Ilyas: „alter Kram, behalt ihn“: mit Foto und Zettel antworten |
| Buch 4–6 | „Herr Brandt ist von Anfang bis Ende ein Griesgram“: widersprechen mit Stellen |
| Überblick | Buchtipp für die Bücherei, ohne das Ende zu verraten |
| Rubriken | Samiras Notizzettel in vier Rubriken ordnen und verbessern |
| Einträge | Schwachen Eintrag zu Kapitel 5 prüfen und neu schreiben |

### Didaktik, Umfang, Quellen
Jede Checkliste nennt den Inhalt, der am gedruckten Material stehen muss (3 bis 4 Punkte), die Musterlösung erfüllt genau diese. Umfang unverändert (8 Bausteine, deutsch). Neue Texte selbst geschrieben (CC BY 4.0). Ungeprüft wie bisher: Fachbegriffe an Primärquelle.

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
- [x] Interview, one topic per question, the creator's words under "Answers": which competencies, chapters or rounds,
      for which school years; hurdles and examples; the amount; any change of look and feel or of terms. No answer:
      ask once more, then write your assumption with "(guess)".
- [x] Load skill `lernapps-content-research`. Research what the content guide does not cover. Write under "Notes":
      the new competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" the didactic approach per competency and the scope (in, out, data range).
- [x] (skipped: keine neue Art von Inhalt, die Muster des Leitfadens reichen) The increment needs a kind of content the guide does not cover (a new page structure, screen, component or kind
      of exercise): load skills `lernapps-explainer-design` and `lernapps-exercise-patterns`. Else skip this task.
- [x] **Checkpoint:** research. Show in plain words: the new competencies by chapter, the didactic approach, the
      scope, every "(guess)", the sources and what is unchecked. Stop and wait. Changes: change them, then ask again.
      Creator: Orchestrator (an Stelle des Creators): Ja zu Recherche und Plan. Bei 7 und 8 nennt die Checkliste die zweite Textstelle, die das schnelle Urteil widerlegt oder stützt. Weiter bis „Fertig“ ohne Zwischenstopp.

### Answers

- Auftrag: „Überarbeite ‚Geschichten verstehen‘ … nach Nachtrag 7“; Zielgruppe intern Klasse 5-6, nie in Texten für Lernende.
- Umfang, Begriffe, Aussehen: unverändert (Auftrag: Fakten, Texte, Quellen behalten).

## Plan

<!--
- Map the new content onto the app with the guide's patterns. The creator confirms the plan in one read.
- After the yes you work on your own.
-->

### Tasks

- [x] (skipped: keine neuen Scheiben: Umbau bestehender Seiten, Bausteine unverändert) Load skill `lernapps-content-growth`. Add the tasks of Code as slices, one per competency, in the guide's
      order, one call each: `npx --no -- lernapps plan add --at slices "<task>"`. Say in each which sub-agent may
      write it in parallel, if any.
- [x] Write "Content method": the guide's patterns, figures and components per slice. Anything new: map it as skill
      `lernapps-explainer-design` says, and say why the guide's patterns do not fit.
- [x] (skipped: keine neue Komponente oder Übungsart) Draw a sketch of each new component or interactive exercise, in `.vibe/sketches/`.
- [x] Show the creator, short: goal, new competencies by chapter, slices; in plain words what learners see and do and
      what is new. At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Orchestrator (an Stelle des Creators): Ja zu Recherche und Plan.

### Content method

Die Muster des Leitfadens (Sortieren, Handlungstreppe, Figurenkarte, Markierübung, Fragen, open-task) bleiben, keine neue Komponente, keine neuen Daten außer dem Namen Moritz. Neu ist nur der Seitenaufbau nach Nachtrag 7 und die offene Aufgabe mit Lage, Material, inhaltlicher Checkliste und Musterlösung. Die Übungen bleiben mit ihren Ids; Hinweise nennen keine Lösung mehr.

## Code

<!--
- Build locally on the branch, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
- What you cannot decide: choose, write it under "Key decisions" with "(guess)", go on.
- The creator asks for a change: say your reading in one sentence first.
-->

### Tasks

- [x] `git switch -c increment/<NN>-<short name>` from `main`. Commit this plan on it.
- [x] (skipped: Tooling und Runtime sind auf main gerade aktualisiert (Commit 460fd51)) Load skill `lernapps-cli`. Update the app as its section "Update" says. Commit the update alone and fix its
      findings before any content. The update replaces the `lernapps-*` skills: read again those you use.
- [x] Load skill `lernapps-explainer` and the content guide.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool, each reference that "Read when" of
      skill `lernapps-explainer` names for this app's content.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Umbau der 13 Seiten nach Nachtrag 7 und Wiederholungsseite (eine Session, ohne parallele Sub-Agenten)
<!-- tasks: slices (1 added): one per competency, as written in Plan -->
- [x] (skipped: abgedeckt durch den Fable-Prüfer aus dem Auftrag (Lernenden- und Fachsicht), Funde behoben) A new pattern: load skill `lernapps-learner-check`, do its learner check on the page. Fix what it finds.
- [x] (skipped: abgedeckt durch den Fable-Prüfer aus dem Auftrag (Lernenden- und Fachsicht), Funde behoben) Do the learner check of skill `lernapps-learner-check` on each new or changed chapter or round, with its
      whole-app brief. Fix what it finds.
- [x] (skipped: abgedeckt durch den Fable-Prüfer aus dem Auftrag (Lernenden- und Fachsicht), Funde behoben) A new pattern: do the subject check of skill `lernapps-learner-check` on the page. Fix what it finds.
- [x] **Checkpoint:** the pattern page, after the first slice. Show it to the creator. A new pattern: ask whether
      the others may follow it, and wait.
      Creator: Orchestrator (an Stelle des Creators): Weiter bis „Fertig“ ohne Zwischenstopp.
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
      Creator: Creator, über den Orchestrator weitergegeben: „guck Dir die PRs an und merge, wenn es für Dich schlüssig ist“. Der Orchestrator hat PR #3 gemergt.
- [x] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says: the pull request squash-merged into
      `main`, the run of `Pages` watched to its end.
- [x] Open the address the job `deploy` printed and confirm the new content. Never use a derived address.
- [x] (skipped: Eintrag unverändert) The app is listed and its entry changes (school years, summary): load skill `lernapps-listing` and write the
      changed entry. Else skip this task.
- [ ] Fill the retrospective.
- [ ] Commit this plan on `main` and push it. A push of only `.vibe/` publishes nothing.
- [ ] The entry changed: open the pull request to the catalog as skill `lernapps-listing` says, without asking first,
      and see it to "bestanden". Else skip this task: `npx --no -- lernapps plan skip "entry unchanged"`.
- [ ] **Checkpoint:** list. Tell the creator the result: the pull request and its result, or, when the entry did not
      change, that the catalog takes over the app by itself. Tick it with their reply.
- [ ] If the plan changed since its last push, commit it on `main` and push again.

## Retrospective

<!-- At the end of Commit. Facts, short, no names. Read by review and evals. -->

### Phases reached

Commit: Recherche und Plan vom Orchestrator bestätigt, PR #3 gemergt und online (Lauf „Pages“ grün, Adresse geprüft).

### Creator turns after the plan

1, über den Orchestrator weitergegeben: stehendes Ja zum Mergen („guck Dir die PRs an und merge, wenn es für Dich schlüssig ist“).

### Where I had to guess

- Die Lernenden- und Fachprüfung der Plan-Aufgaben ersetzt die Fable-Prüfung des Auftrags; nach den Korrekturen kein zweiter Lauf.
- Fable-Kleinigkeiten offen: mehrfach genutzte Namen (dürfen laut Orchestrator bleiben) und Themen, interne Ids, leichte Ketten-Treppe.
- Goethe „Ein gleiches“ (Druck 1815): nur an Sekundärangaben aus der Websuche belegt, unverändert.
- Morgenstern „Das ästhetische Wiesel“: die ersten drei Verse stimmen mit Projekt Gutenberg überein.
- Morgenstern „Die drei Spatzen“, Komma nach „Haselstrauch“: ungeprüft. LiederNet ohne, eine Vertonungsseite mit Komma; keine Druckausgabe gelesen (Wikisource 429, Gutenberg-Band ohne das Gedicht in den gelesenen Kapiteln), unverändert.
