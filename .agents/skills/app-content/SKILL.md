---
name: app-content
description: Use for any content work in this app - researching, writing, extending, correcting or reviewing its competencies, chapters, pages, rounds, questions, exercises, figures, terms or sources. This app's own content decisions; they take precedence over the generic lernapps content skills. Load it before you change any content.
---

# Content guide of this app

## Curriculum

Deutsch, Richtstufe 5–6 (intern; nie in Titel, Text, Repo oder README). Orientation: lernapps.net Lernlandkarte
Deutsch (https://lernapps.net/apps/map/deutsch.json: iCan, requires, Stufe) and issue lernapps/apps#1489, epic
lernapps/apps#488. Chapters 1–5: strand „Sich mit Texten und anderen Medien auseinandersetzen“; chapter 6: „Lesen“.

## Competencies

Ids are bare in page front matter (`deutsch` unit app).

- Pages per chapter: text `erfunden`, `absicht`; formen `drei-formen`; handlung `ort-zeit-figuren`, `treppe`;
  figuren `karte`, `eigenschaft`, `bewerten`; buch `kapitel-eins-drei`, `kapitel-vier-sechs`, `ueberblick`; tagebuch
  `kernaussagen`, `rubriken`, `eintraege`.
- Text (`src/text/`): „Ich kann erfundene und wirkliche Geschichten unterscheiden.“ `fiktion-und-wirklichkeit`;
  „Ich kann erkennen, was ein Text will.“ `textfunktionen`.
- Formen (`src/formen/`): „Ich kann Erzählung, Gedicht und Theaterstück unterscheiden.“ `epik-lyrik-dramatik`.
- Handlung (`src/handlung/`): „Ich kann die Handlung einer Geschichte erschließen.“ `handlung-erschliessen`.
- Figuren (`src/figuren/`): „Ich kann Figuren untersuchen.“ `figuren-untersuchen`; „Ich kann das Verhalten von
  Figuren bewerten.“ `figurenverhalten-bewerten`.
- Buch (`src/buch/`): „Ich kann ein ganzes Buch lesen und verstehen.“ `jugendbuch-lesen`.
- Tagebuch (`src/tagebuch/`): recap `deutsch/kernaussagen-wiedergeben`; „Ich kann ein Lesetagebuch führen.“
  `lesetagebuch`.

## Content structure

Chapter order in `src/app.yaml`: text, formen, handlung, figuren, buch, tagebuch. A page: front matter
(competencies, `scope`), then:

1. A first `text` block: connects to the previous page and says in the learner's own life why this is needed. Never
   „Ich kann …“ or „Hier lernst du …“.
2. `einstieg`: a find or puzzle the learner notices something in, never a definition.
3. `erklaerung`: one flowing text that explains exactly that find, at most one „**Merke: …**“ sentence in it. No
   second box, list or table with the same content. `definition` cards only for a new term, not repeated in the text.
4. `uebung`: easy to hard; justify and apply. No hint names the solution.
5. One `open-task` at the end of the page: a situation with an addressee („Luca fragt dich …“), invented material as
   a `quote` block under `material`, more than the closed exercises ask (transfer, distinguish, judge), 3 to 4
   `points` that name the content this material requires (not the form), and a `solution` that fulfils exactly them.
   Where a quick judgement is at stake, a point names the second passage that refutes or supports it.

At least one question or generated block per page. A recap page only has the connecting first paragraph, the recap
text and a self-test. Model page: `src/handlung/treppe.yaml`.

## Terminology

Address „du“, plain German (ISO 24495). Used: Handlung, Handlungstreppe, Höhepunkt (höchste Spannung), Fuß (Ort,
Zeit, Figuren), Hauptfigur, Nebenfigur, Figurenkarte, Sachtext, erzählender Text, Epik, Lyrik, Dramatik, Vers,
Strophe, Regieanweisung, Lesetagebuch. Avoided: Protagonist, Plot, Spannungsbogen (Erzählkurve is another app);
Märchen/Fabel/Sage, Reim und Metrum, Charakterisierung, Figurenkonstellation, Erzähler als Perspektive. A term is
explained before it is used. Feedback never states the solution; it asks the question that leads to it.

## Exercise patterns

Data lives in `src/data/*.yaml`; child-facing texts are props. Components only import vue, the runtime and their own
folder.

- Sortieren (`Sortieren`, data `src/data/sortieren.yaml`, extra cards built by `Textbaukasten.ts` from
  `src/data/textbausteine.yaml`): `runde` + `anzahl`; feedback is the card's `hinweis`, a question.
- Handlungstreppe (`Handlungstreppe`, stories built by `Geschichtenbaukasten.ts` from `src/data/themen.yaml`):
  `auswahl`, `groesse` 3–8, `hoehepunktMarkieren`. Example: `treppe-acht` on `handlung/treppe`. The order must be
  readable from signals in the step texts.
- Figurenkarte (`Figurenkarte`, modes felder, eigenschaft, urteil): pools on the page or in `src/data/`.
- Markierübung (`MarkingExercise` over `AnnotatedTextExercise`): texts in `src/texts/`.
- single-choice / multiple-choice: distractors from the same text, equal number of options, correct option not
  always in the same position (the runtime shuffles deterministically).
- open-task: see page structure; nothing is sent. No `>` quotations in `task` (build error). Quote point texts that
  contain a comma.
- Practice book „Die blaue Dose“: `src/texts/kapitel-1.md` … `kapitel-6.md`, read with `TextReader` (ids
  `kapitel-N`), one question per chapter whose wrong answers name the chapter. `Buchblatt` is the print template for the
  learner's own book: no storage, no name field.
- Figure pool: `src/data/figuren.yaml` (Paula, Emil with explicit and implicit passages `paula-text`/`emil-text`;
  Nela, Herr Brandt and their book rounds `nela-k2`/`brandt-k4`); fixed judging story inline on
  `figuren/bewerten`.
- Exercise component blocks need `examples` with an accepted and a rejected answer for seed 1.

## Figures

No images. `HandlungstreppeAnzeige` shows a finished staircase with the peak marked by a label and a frame (never
colour alone). Cards and staircases work by buttons, not dragging only.

## Sources

Own texts (CC BY 4.0) or public-domain texts with source named under the text; old spelling updated gently, no words
or sentences changed. „informiert“ cards use curated facts only. Spannung is linked to the German Wikipedia article
„Spannungskurve“. Technical terms are unchecked at a primary source.

## Adding a chapter or round

1. Add `src/<chapter>/chapter.yaml` and its entry in `src/app.yaml`.
2. Add pages with competencies and `scope`.
3. Put data in `src/data/`, texts in `src/texts/`; reuse the patterns above.
4. End each page with an `open-task`; keep nothing stored and ask for no names. Add 2 bis 3 exercises per page to
   `selfAssessment` in the chapter's `chapter.yaml` (skill `lernapps-explainer-self-assessment`).
5. `npx vp check --fix`, tests, `npx --no -- lernapps check`, commit.

## Rules learned from mistakes

- Vary the peak's position in generated staircases (it was always step 6).
- A feedback question must not name the peak step (it did).
- The order of steps must follow from a text signal; say the signal in the feedback („war losgelaufen“).
- Never write text that promises a button the component does not show.
- Check external links (one was 404).
- Fuß tasks: place and time never stand word for word in the steps; two figures per story.
- No grade level in any learner text („5. Klasse“ slipped in once).
- Distractors are plausible misconceptions, all options built alike.
- No name that pairs a figure behaving badly with a stereotype of origin.
- Replacing a whole section can drop an exercise: build after every edit (`selfAssessment` catches ids).
