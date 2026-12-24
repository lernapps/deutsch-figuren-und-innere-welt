import { expect, test } from "vite-plus/test";
import { parse } from "yaml";
import { check, describe, erklaerung, generate, reason, solution, wendungVon, wrong, type Props } from "./Sinnesrad.ts";
import data from "../data/sinneswendungen.yaml?raw";

const wendungen = parse(data) as Props["wendungen"];
const felder = [
  { id: "sehen", name: "sehen", man: "sieht man" },
  { id: "hören", name: "hören", man: "hört man" },
  { id: "riechen", name: "riechen", man: "riecht man" },
  { id: "schmecken", name: "schmecken", man: "schmeckt man" },
  { id: "fühlen", name: "fühlen", man: "fühlt man" },
];
const texte: Props["texte"] = {
  aufgabe: "Ordne zu.",
  felder,
  vorrat: "Wendungen",
  feld: "{name}, {n}",
  leer: "leer",
  gelegt: "{wendung} → {feld}",
  zurueck: "{wendung} zurück",
  falsch: "„{wendung}“ nicht bei {feld}. Achte auf „{wort}“.",
  unbeantwortet: "Ordne alle.",
  richtig: "Richtig",
  erklaerung: "„{wort}“ {man}",
  und: "und",
  oder: "oder",
};
const props: Props = { wendungen, texte };

test("Daten: eindeutige Kennungen, ein oder zwei Sinne, das Wort steht in der Wendung", () => {
  expect(new Set(wendungen.map((w) => w.id)).size).toBe(wendungen.length);
  for (const w of wendungen) {
    expect([1, 2], w.id).toContain(w.sinne.length);
    expect(new Set(w.sinne.map((s) => s.sinn)).size, w.id).toBe(w.sinne.length);
    for (const s of w.sinne) {
      expect(
        felder.some((f) => f.id === s.sinn),
        w.id,
      ).toBe(true);
      // „schmeckt süß“: jedes Wort steht in der Wendung
      for (const teil of s.wort.split(" ")) expect(w.text, w.id).toContain(teil);
    }
  }
});

test("viele Startwerte: 5 bis 8 Wendungen, mindestens drei Sinne, etwa jede siebte absurd", () => {
  const anzahlen = new Set<number>();
  const gesehen = new Set<string>();
  let alle = 0;
  let absurd = 0;
  for (let seed = 1; seed <= 1000; seed++) {
    const t = generate(seed, props);
    expect(generate(seed, props)).toEqual(t);
    expect(new Set(t.wendungen).size).toBe(t.wendungen.length);
    anzahlen.add(t.wendungen.length);
    alle += t.wendungen.length;
    absurd += t.wendungen.filter((id) => wendungVon(props, id)?.absurd).length;
    expect(new Set(t.wendungen.map((id) => t.richtig[id]?.[0])).size).toBeGreaterThanOrEqual(3);
    for (const id of t.wendungen) gesehen.add(id);
    expect(check(t, solution(t))).toBe(true);
    expect(check(t, wrong(t))).toBe(false);
    expect(reason(t, wrong(t), props)).toMatch(/Achte auf/);
    expect(describe(t, props).solution).toContain("man");
  }
  expect([...anzahlen].toSorted((a, b) => a - b)).toEqual([5, 6, 7, 8]);
  expect(gesehen.size).toBe(wendungen.length);
  expect(absurd / alle).toBeGreaterThan(0.1);
  expect(absurd / alle).toBeLessThan(0.18);
});

test("bei zwei Sinnen gilt jeder von beiden, jeder andere nicht", () => {
  for (const w of wendungen.filter((x) => x.sinne.length === 2)) {
    const task = { wendungen: [w.id], richtig: { [w.id]: w.sinne.map((s) => s.sinn) } };
    for (const f of felder) expect(check(task, { [w.id]: f.id })).toBe(w.sinne.some((s) => s.sinn === f.id));
  }
});

test("die Rückmeldung nennt das tragende Wort, aber nicht den Sinn", () => {
  const task = { wendungen: ["feuer"], richtig: { feuer: ["hören"] } };
  const grund = reason(task, { feuer: "sehen" }, props) ?? "";
  expect(grund).toContain("„knistert“");
  expect(grund).not.toContain("hör");
  expect(erklaerung(wendungVon(props, "feuer")!, texte)).toBe("„knistert“ hört man");
  expect(reason(task, { feuer: "hören" }, props)).toBeUndefined();
  expect(check(task, undefined)).toBe(false);
});

const seiten = import.meta.glob("../schildern/*.yaml", { query: "?raw", import: "default", eager: true });
type Block = { type: string; blocks?: Block[]; options?: { correct: boolean }[] };
const alleBloecke = (b: Block[]): Block[] => b.flatMap((x) => [x, ...alleBloecke(x.blocks ?? [])]);

test("Kapitel Schildern: vier Optionen je Auswahlfrage, die richtige steht nicht immer an derselben Stelle", () => {
  const fragen = Object.values(seiten)
    .flatMap((raw) => alleBloecke((parse(raw as string) as { blocks?: Block[] }).blocks ?? []))
    .filter((b) => b.type === "single-choice" || b.type === "multiple-choice");
  expect(fragen.length).toBeGreaterThan(5);
  for (const f of fragen) expect(f.options).toHaveLength(4);
  const stellen = fragen.filter((f) => f.type === "single-choice").map((f) => f.options!.findIndex((o) => o.correct));
  expect(new Set(stellen).size).toBeGreaterThan(2);
});
