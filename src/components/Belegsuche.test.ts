import { expect, test } from "vite-plus/test";
import { parse } from "yaml";
import { check, describe, generate, reason, solution, vorrat, wrong, zeilen, type Props } from "./Belegsuche.ts";
import datei from "../texts/vor-dem-auftritt.md?raw";
import data from "../data/belege-auftritt.yaml?raw";

const text = datei.split("---\n")[2] ?? "";
const aufgaben = parse(data) as Props["aufgaben"];

const texte: Props["texte"] = {
  zeile: "„{aussage}“",
  aussage: "Z. {zeile}",
  pruefen: "{aussage} „{zitat}“ (Z. {zeile})",
  keiner: "Kein Beleg",
  gewaehlt: "Z. {zeile}",
  nichts: "",
  zeilename: "Zeile {zeile}",
  belegmarke: "Beleg",
  urteile: [
    { id: "passt", name: "passt" },
    { id: "zeile", name: "Zeile" },
    { id: "anderes", name: "anderes" },
  ],
  falschZeile: "Z. {zeile} trägt das nicht. {ort} {grund}",
  falschKeiner: "Z. {zeile}: {grund}",
  falschIndirekt: "Z. {zeile}: {grund}",
  falschNicht: "Es gibt eine Stelle. {ort}",
  ort: "{absatz}",
  falschAussage: "Z. {zeile} {grund}",
  falschPruefen: "Z. {zeile} {grund}",
  unbeantwortet: "Wähle etwas.",
  zeilen: "Zeilen",
};
const props = (modus: Props["modus"], auswahl?: string): Props => ({ text, aufgaben, modus, auswahl, texte });

test("Zeilen zählen wie K-16", () => {
  const z = zeilen(text);
  expect(z).toHaveLength(19);
  expect(z[1]?.text).toContain("knetete seine Mütze");
  expect(z[5]?.absatz).toBe(2);
});

test("jede Zeilenangabe der Daten gibt es im Text", () => {
  const n = zeilen(text).length;
  for (const a of aufgaben) {
    for (const z of a.zeilen ?? []) expect(z, a.id).toBeLessThanOrEqual(n);
    if (a.zeile !== undefined) expect(a.zeile).toBeLessThanOrEqual(n);
  }
});

test.each([
  ["zeile", "woertlich"],
  ["zeile", "indirekt"],
  ["zeile", "woertlich,indirekt,keiner"],
  ["aussage", undefined],
] as const)("%s %s: Lösung richtig, falsche Antwort falsch mit Grund", (modus, auswahl) => {
  const p = props(modus, auswahl);
  for (let seed = 1; seed <= 60; seed++) {
    const t = generate(seed, p);
    expect(check(t, solution(t))).toBe(true);
    expect(check(t, wrong(t))).toBe(false);
    expect(reason(t, wrong(t), p)).toBeTruthy();
    expect(describe(t, p).solution).toBeTruthy();
  }
});

test("alle Aufgaben kommen vor, jede richtige Zeile gilt", () => {
  const p = props("zeile", "woertlich,indirekt,keiner");
  const n = vorrat(p).length;
  const gesehen = new Set<string>();
  for (let seed = 1; seed <= n; seed++) {
    const t = generate(seed, p);
    gesehen.add(t.aufgabe);
    for (const z of t.zeilen) expect(check(t, z)).toBe(true);
  }
  expect(gesehen.size).toBe(n);
});

test("die richtige Aussage steht nicht immer an derselben Stelle", () => {
  const p = props("aussage");
  const stellen = new Set<number>();
  for (let seed = 1; seed <= 20; seed++) stellen.add(generate(seed, p).angebote.indexOf("r"));
  expect(stellen.size).toBeGreaterThan(2);
});

test("alle vertretbaren Zeilen gelten, „kein Beleg“ erklärt sich in der Lösung", () => {
  const p = props("zeile");
  for (let seed = 1; seed <= vorrat(p).length; seed++) {
    const t = generate(seed, p);
    if (t.richtig === 0) expect(describe(t, p).solution.length).toBeGreaterThan(30);
    if (t.aufgabe === "angespannt") expect(check(t, 18)).toBe(true);
  }
});
