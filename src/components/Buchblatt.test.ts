import { expect, test } from "vite-plus/test";
import quelle from "./Buchblatt.vue?raw";

test("das Buchblatt speichert und sendet nichts", () => {
  expect(quelle).not.toMatch(/localStorage|sessionStorage|fetch\(|indexedDB|defineEmits/);
});
