import { expect, test } from "vite-plus/test";
import { parse } from "yaml";
import daten from "../data/themen.yaml?raw";
import { baue, type Thema } from "./Geschichtenbaukasten.ts";
import { check, generate, reason, solution, wrong, type Props } from "./Handlungstreppe.ts";

const themen = parse(daten) as Thema[];

test("jedes Thema, jede Größe, viele Startwerte: vollständig, ohne Platzhalter, mit Höhepunkt", () => {
  for (const t of themen) {
    for (let n = 3; n <= 8; n++) {
      for (let seed = 1; seed <= 20; seed++) {
        const g = baue(t, n, seed);
        const ids = g.schritte.map((s) => s.id);
        expect(ids.length).toBeGreaterThanOrEqual(3);
        expect(ids.length).toBeLessThanOrEqual(n);
        expect(ids).toContain(g.hoehepunkt);
        expect(ids.at(-1)).not.toBe(g.hoehepunkt);
        expect(JSON.stringify(g)).not.toMatch(/[{}]name|\{helfer\}|\{zeit\}/);
        expect(baue(t, n, seed)).toEqual(g);
      }
    }
  }
});

test("Handlungstreppe mit Themen: Lösung richtig, falsche Antwort falsch, mit Grund", () => {
  const texte = {
    falschFolge: "{schritt} {grund}",
    falschHoehepunkt: "{schritt} {grund}",
    falschFuss: "{was}",
    ort: "Ort",
    zeit: "Zeit",
  } as Props["texte"];
  const props: Props = {
    modus: "ordnen",
    geschichten: [],
    themen,
    groesse: 8,
    fussZeigen: true,
    hoehepunktMarkieren: true,
    texte,
  };
  for (let seed = 1; seed <= 200; seed++) {
    const task = generate(seed, props);
    expect(check(task, solution(task))).toBe(true);
    expect(check(task, wrong(task))).toBe(false);
    expect(reason(task, wrong(task), props)).toBeTruthy();
  }
});

test("die Höhepunkt-Rückmeldung nennt den Höhepunkt nicht", () => {
  for (const t of themen) {
    const g = baue(t, 8, 1);
    const hp = g.schritte.find((s) => s.id === g.hoehepunkt);
    expect(hp?.grund).not.toContain(hp?.text);
    expect(hp?.grund.startsWith("Frag dich")).toBe(true);
  }
});
