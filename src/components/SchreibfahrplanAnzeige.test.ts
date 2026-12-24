// Herkunft: lernapps/deutsch-maerchen-fabeln-sagen (Commit 5ca4f5c), src/components/SchreibfahrplanAnzeige.test.ts (K-01, Anzeige).
import { expect, test } from "vite-plus/test";
import { anzeigeHalte } from "./SchreibfahrplanAnzeige.ts";

test("vier Haltestellen in ihrer Reihenfolge, nur die aktive markiert", () => {
  const halte = anzeigeHalte(
    [
      { nr: 3, name: "Schreiben", frage: "c" },
      { nr: 1, name: "Ziel und Adressat", frage: "a" },
      { nr: 4, name: "Überarbeiten", frage: "d" },
      { nr: 2, name: "Plan", frage: "b" },
    ],
    2,
  );
  expect(halte.map((h) => h.nr)).toEqual([1, 2, 3, 4]);
  expect(halte.filter((h) => h.aktiv).map((h) => h.name)).toEqual(["Plan"]);
  expect(anzeigeHalte([{ nr: 1, name: "x", frage: "y" }]).some((h) => h.aktiv)).toBe(false);
});
