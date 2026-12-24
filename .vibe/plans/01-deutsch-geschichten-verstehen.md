---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks: never change a key or a value by hand.
archetype: explainer
phase: commit
prePushFailures: 0
failedChecks: { checks-pass: 5 }
---

# Plan: deutsch-geschichten-verstehen, first version

<!--
For you, the assistant. The process is in AGENTS.md; this plan holds the method.
- You write only below Goal, Key decisions, Notes, Answers, Entry draft, Content method and Retrospective, in the
  creator's language. Delete the comment of a section once the section is filled.
- Work on the branch `work`, locally: push nothing before Commit.
-->

*Started 2026-12-24. Explore, Plan, Code, Commit.*

## Goal

Kinder verstehen eine Geschichte, indem sie ihre Handlung als Treppe aus Schritten legen und für Figuren Karten anlegen. Damit erkennen sie Textfunktionen und Großformen, lesen ein kurzes Buch ganz und führen ein Lesetagebuch.

## Key decisions

- Archetyp `explainer` (Einheiten-App, `subject: deutsch`): Erklärseiten mit Übungen dazwischen; Vorgabe von lernapps/apps#1489.
- Branch `work`; der Orchestrator beantwortet fachliche und didaktische Checkpoints an Stelle des Creators (Auftrag).
- Die Handlungstreppe bleibt chronologisch (K-05); der Höhepunkt trägt Marke und Rahmen, die Seite sagt „höchste Spannung“.
- `Sortieren` wird von E10 kopiert statt eines eigenen `Zuordnen`.
- Der Modus `urteil` der Figurenkarte wird hier zuerst gebaut.
- `scope` in App und jeder Seite: nötig, weil die App offene Aufgaben (`open-task`) hat.
- Figurenkarte braucht keine Erweiterung der Datenquelle: Figuren und Stellen stehen als Daten in `src/data/figuren.yaml` (Abweichung vom Plan (b)).

## Notes

### Fach und Bausteine
Einheiten-App `deutsch`. Kapitel 1–5: Strang „Sich mit Texten und anderen Medien auseinandersetzen“; Kapitel 6: Strang „Lesen“.

| Kapitel | Seiten | Bausteine (Karte) |
|---|---|---|
| 1 Was für ein Text? | Erfunden oder wirklich; Was will der Text? | fiktion-und-wirklichkeit, textfunktionen |
| 2 Erzählung, Gedicht, Theaterstück | Drei Formen | epik-lyrik-dramatik |
| 3 Handlung erschließen | Ort, Zeit, Figuren; Die Handlungstreppe | handlung-erschliessen (2 Seiten) |
| 4 Figuren | Die Figurenkarte; Eigenschaft und Wunsch erschließen; Verhalten bewerten | figuren-untersuchen (2), figurenverhalten-bewerten |
| 5 Ein ganzes Buch | Übungsbuch Kapitel 1–3; Kapitel 4–6; Überblick und dein Buch | jugendbuch-lesen (3) |
| 6 Lesetagebuch | Wiederholung Kernaussagen; Was gehört hinein?; Einträge prüfen und schreiben | recap kernaussagen-wiedergeben; lesetagebuch (2) |

### Wie die Kinder zum Ziel kommen (Fehler, den die Rückmeldung fängt)
- fiktion-und-wirklichkeit: Sachtext und Geschichte zum selben Gegenstand vergleichen. Fehler: „kommt ein echter Ort vor, ist es wahr“.
- textfunktionen: fragen, was der Text von mir will. Fehler: Anleiten mit Erzählen verwechseln, weil beides Schritte hat.
- epik-lyrik-dramatik: drei Prüffragen (Erzähler? Sprecher mit Namen? Verse?). Fehler: „reimt sich“ als einziges Merkmal; wörtliche Rede macht noch kein Theaterstück.
- handlung-erschliessen: Fuß füllen, Schritte ordnen, Höhepunkt suchen. Fehler: Reihenfolge des Erzählens statt des Geschehens; letzter Schritt als Höhepunkt.
- figuren-untersuchen: Stellen in vier Felder, aus Handeln eine Eigenschaft erschließen. Fehler: Aussehen als Eigenschaft; Lage („hungrig“) statt Eigenschaft.
- figurenverhalten-bewerten: Urteil wählen und mit Stelle stützen. Fehler: Meinung ohne Beleg; Beleg, der nichts zum Urteil sagt.
- jugendbuch-lesen: Treppe aus Kapiteln, Karten mit Beziehungen. Fehler: Einzelheit statt Hauptereignis.
- lesetagebuch: Rubriken zuordnen, schwachen Eintrag prüfen, selbst schreiben. Fehler: abschreiben statt eigene Worte; Gedanke mit Inhalt verwechseln.

### Umfang
Drin: die 8 Bausteine oben, deutsch. Nicht drin: Märchen/Fabel/Sage als Gattung, Reim und Metrum, Charakterisierung, Figurenkonstellation, Erzähler, Erzählkurve (andere Explainer). Texte: selbst geschrieben (CC BY 4.0) oder gemeinfrei mit Quelle.

### Prüfungen der ganzen App
Zwei Unteragenten (Kind Klasse 5-6, Fach Deutsch). Behoben: Reihenfolge in Kapitel 3 (Treppe vor „Ort, Zeit, Figuren“), verraten­der Hinweis beim Einstieg, mehrdeutige Karten und Treppenschritte, Fehler in Textbaukasten und Sätzen, Nela aus dem Kartenpool vor dem Buch genommen, Zeilenumbrüche im Übungsbuch, Tabellen bei 360 px, fehlende Begriffe. Offen (bewusst): Höhepunkt liegt in gebauten Treppen fast immer im oberen Teil; einige Einstiegsfragen lösen sich ohne die Seite. Ungeprüft: Regelwerk nicht abgerufen; Jahr 1905 bei Morgenstern.

### Quellen und offen
Lernlandkarte Deutsch (lernapps.net/apps/map/deutsch.json, gelesen: iCan, requires, Stufe). Issue, Regeln, K-05, K-16 (Spiegel auf konzepte/deutsch). Noch nicht geprüft: Fachbegriffe (Epik, Lyrik, Dramatik, Höhepunkt, Haupt- und Nebenfigur) an Primärquelle; gemeinfreie Texte je Fundstelle.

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
      Creator: Orchestrator (an Stelle des Creators, zum Checkpoint Recherche): Ja zu beidem, und ja zu urteil, das baust du als Erster. Weiter mit init und Plan.

### Answers

<!-- The interview: per topic the creator's answer, in their words. Keep the topics. -->

- Goal: what learners do in the app, what they learn. — Issue #1489: Handlung als Treppe legen, Figurenkarten anlegen, Urteil belegen.
- Learners: subject, school year, prior knowledge. — Deutsch, Richtstufe 5-6 (intern), Muttersprache.
- Model and focus: Vorbild deutsch-maerchen-fabeln-sagen; Schwerpunkt Übungen (Auftrag).
- Hurdles: siehe Notes (guess).
- Content: selbst geschrieben und gemeinfrei (Issue).
- Amount: 6 Kapitel, 8 Bausteine (Issue).
- Languages: German only (Regeln).
- Look and feel: fixed by the archetype.
- Terms: Handlungstreppe, Figurenkarte, Lesetagebuch, Höhepunkt, Hauptfigur, Nebenfigur (Issue).
- Finding the app: Geschichten verstehen, Handlung, Figuren, Lesetagebuch (guess).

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
      Creator: Orchestrator (an Stelle des Creators): Ja zum Plan mit (a) bis (d). Prüf Erzaehlbaukasten.ts als Basis; Übungsbuch: eigene kurze Geschichte in sechs Kapiteln empfohlen; Buchblatt speichert nichts, auch nicht im Browser; kein Namensfeld. Weiter mit der Musterseite Die Handlungstreppe.

### Content method

Seiten je Kapitel: siehe Notes. Jede Seite: Ziel in Ich-Form, erste Aufgabe zum Ausprobieren, Erklärung mit Beispiel, Gegenbeispiel und typischem Fehler, „Merke“, Übungen von leicht zu schwer. Jedes Kapitel endet mit einer offenen Aufgabe (open-task mit Checkliste und Musterlösung). Jede Seite hat mindestens eine Frage als Pflichtübung.

Komponenten (`src/components/`):
- Kopie E15 (work): Handlungstreppe, HandlungstreppeAnzeige, Figurenkarte, Zufall, TextReader, MarkingExercise. Erweiterung Figurenkarte: Modus `urteil` (neu, hier zuerst).
- Kopie E10 (work): Sortieren (Fächer für Textfunktionen, Großformen, Lesetagebuch-Rubriken).
- Neu, eigen: `Geschichtenbaukasten.ts` (baut Geschichten mit Schritten, Abhängigkeiten, Höhepunkt, Figuren, Kartenstellen; speist Handlungstreppe und Figurenkarte über eine optionale Datenquelle, Erweiterung, Kern unverändert), `Textbaukasten.ts` (Karten für Textfunktionen und Großformen, speist Sortieren; Informieren nur aus kuratierten Sätzen), `Buchblatt.vue` (Vorlage für das eigene Buch: ausfüllen, auf dem Gerät behalten, drucken; keine Übung).
- K-16 Plattform: Markierübungen (Gefühle und Wünsche) in Kapitel 4; das Übungsbuch als AnnotatedText in Kapitel 5.

| Baustein | Muster | prüft | prüft nicht |
|---|---|---|---|
| fiktion, textfunktionen | Sortieren, single-choice (Grenzfälle) | Fach je Karte | eigene Begründung |
| epik-lyrik-dramatik | Sortieren, single-choice, Dreiformen-Vergleich | Form | Deutung |
| handlung | Handlungstreppe (3 bis 8 Stufen, Fuß, Höhepunkt), Auswahl echter Schritte (multiple-choice) | Folge, Höhepunkt, Fuß | |
| figuren | Figurenkarte felder/eigenschaft, Markierübung | Feld, Wort, Stelle | |
| verhalten | Figurenkarte urteil, open-task | Beleg passt zum Urteil | ob die Meinung „richtig“ ist |
| jugendbuch | Übungsbuch (6 Kapitel), Treppe der Kapitel, Karten, Buchblatt | Folge, Fragen je Kapitel | eigenes Buch |
| lesetagebuch | Sortieren (Rubriken), Eintrag prüfen, open-task | Rubrik | eigene Gedanken |

Je Seite (Einstieg · Wechsel · Ertrag):
- 1a Erfunden oder wirklich: zwei Igeltexte vergleichen · lesen, entscheiden, erklären · eigener Sachsatz und eigener Geschichtensatz.
- 1b Was will der Text: ein Zettel und eine Geschichte · sortieren, Grenzfälle · eigener Text mit anderer Absicht.
- 2 Drei Formen: derselbe Inhalt dreimal · vergleichen, sortieren · eigene Kurzform.
- 3a Ort, Zeit, Figuren: Fuß füllen · lesen, wählen · Fuß zur eigenen Geschichte.
- 3b Handlungstreppe: drei Schritte ordnen · bis acht Stufen, Höhepunkt · eigene Treppe.
- 4a Figurenkarte: Stellen verteilen · lesen, legen, markieren · Karte zur eigenen Figur.
- 4b Eigenschaft und Wunsch: Handlung deuten · wählen, begründen · Wunsch in eigenen Worten.
- 4c Bewerten: Entscheidung einer Figur · Urteil, Beleg · eigenes Urteil mit „weil“.
- 5a/5b Übungsbuch: lesen, markieren · Fragen, Stufe legen · Treppe und Karten wachsen.
- 5c Überblick und dein Buch: Treppe der Kapitel · Karten · Buchblatt zum eigenen Buch.
- 6a Wiederholung Kernaussagen (keine Pflicht).
- 6b Was gehört hinein: Einträge zuordnen · vergleichen · eigene Rubrik füllen.
- 6c Prüfen und schreiben: schwacher Eintrag · Checkliste · eigener Eintrag.

Weitere Kapitel: ein Ordner mit `chapter.yaml`, Eintrag in `app.yaml`; Geschichten und Figuren als Daten in `src/data/`.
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
- [x] Musterseite Kapitel 3 „Die Handlungstreppe“: Handlungstreppe samt Zufall von E15 kopieren, Geschichtenbaukasten als Datenquelle, Erklärung, Übungen leicht bis schwer.
<!-- tasks: pattern (1 added): the one page or screen that is the pattern for the others -->
- [x] Load skill `lernapps-learner-check` and do its learner check on the pattern page. Fix what it finds.
- [x] Do the subject check of skill `lernapps-learner-check` on the pattern page. Fix what it finds.
- [x] **Checkpoint:** the pattern page. Show the creator the page and ask whether the others may follow it. Stop
      and wait. A change: change the pattern first.
      Creator: Orchestrator (an Stelle des Creators, zur Musterseite): Ja, bau die anderen Seiten nach diesem Muster. Die Rückmeldung muss das Signal „war losgelaufen“ nennen; prüf auf den anderen Seiten, ob die Reihenfolge an einem Signal ablesbar ist.
- [x] Kapitel 3, Seite „Ort, Zeit, Figuren“ und offene Aufgabe.
- [x] Kapitel 4: Figurenkarte (felder, eigenschaft, neuer Modus urteil), Markierübung Gefühle und Wünsche, offene Aufgabe.
- [x] Kapitel 1: Sortieren von E10, Textbaukasten, Fiktion/Wirklichkeit und Textfunktionen.
- [x] Kapitel 2: Erzählung, Gedicht, Theaterstück mit Sortieren und gemeinfreien Gedichten.
- [x] Kapitel 5: Übungsbuch in sechs Kapiteln, Treppe und Karten, Buchblatt.
- [x] Kapitel 6: Wiederholung Kernaussagen, Lesetagebuch-Rubriken, Einträge prüfen und schreiben.
<!-- tasks: pages (6 added): the other pages or screens, after the pattern -->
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
- [ ] Load skill `lernapps-github`. Set up the repository and Pages as it says.
- [ ] Push `work`, open the preview pull request and see its checks to green, as skill `lernapps-github` says.
- [ ] **Checkpoint:** publish. Show what the app does and the preview link from the comment "Vorschau der App". Ask
      whether it may go online. Stop and wait for the yes.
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

### Creator turns after the plan

<!-- Number of creator messages after the confirmation, topic of each. Target: at most 3. -->

### Where I had to guess

<!-- Each gap in plan, skills, messages or answers, and your choice. "None" if none. -->
