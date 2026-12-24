import { expect, test } from "vite-plus/test";
import { parse } from "yaml";
import raw from "../data/textbausteine.yaml?raw";
import { bauen, type Baustein } from "./Textbaukasten.ts";

const bausteine = parse(raw) as Baustein[];

test("viele Startwerte: jede gebaute Karte ist vollständig, gehört in das Fach ihres Bauplans und kommt einmal vor", () => {
  for (const runde of new Set(bausteine.map((b) => b.runde))) {
    for (let seed = 1; seed <= 200; seed++) {
      const karten = bauen(bausteine, runde, seed);
      expect(karten.every((k) => !/[{}]/.test(k.text) && k.hinweis.length > 0)).toBe(true);
      expect(new Set(karten.map((k) => k.text)).size).toBe(karten.length);
      expect(new Set(karten.map((k) => k.id)).size).toBe(karten.length);
      for (const k of karten)
        expect(bausteine.some((b) => b.runde === runde && b.fach === k.fach && b.hinweis === k.hinweis)).toBe(true);
    }
  }
});
