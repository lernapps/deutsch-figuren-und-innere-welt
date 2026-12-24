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
  ["pruefen", undefined],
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

test("pruefen: das Zitat steht in seiner Zeile, und das Urteil passt zur Angabe", () => {
  const z = zeilen(text);
  for (const a of vorrat(props("pruefen"))) {
    expect(z[(a.zeile ?? 0) - 1]?.text, a.id).toContain(a.zitat);
    if (a.urteil === "zeile") {
      expect(a.angabe, a.id).not.toBe(a.zeile);
      expect(z[(a.angabe ?? 0) - 1]?.text, a.id).not.toContain(a.zitat);
    } else expect(a.angabe, a.id).toBe(a.zeile);
  }
});

test("indirekt: die Aussage teilt kein Wort mit ihrer Zeile", () => {
  const z = zeilen(text);
  const fuell = new Set(
    "tim nele der die das den dem ein eine einen er sie es ist hat und zu auf an in im am mit dass nicht sich seine seinen noch schon für von".split(
      " ",
    ),
  );
  const woerter = (s: string) =>
    (s.toLowerCase().match(/\p{L}+/gu) ?? []).filter((w) => !fuell.has(w)).map((w) => w.slice(0, 5));
  for (const a of aufgaben) {
    if (a.art !== "indirekt") continue;
    for (const nr of a.zeilen ?? []) {
      const gleich = woerter(a.aussage ?? "").filter((w) => woerter(z[nr - 1]?.text ?? "").includes(w));
      expect(gleich, `${a.id} Z. ${nr}`).toEqual([]);
    }
  }
});

type Frage = { type?: string; text?: string; options?: { correct?: boolean }[] };
const mehrfach = (o: unknown): Frage[] =>
  o === null || typeof o !== "object"
    ? []
    : [...((o as Frage).type === "multiple-choice" ? [o as Frage] : []), ...Object.values(o).flatMap(mehrfach)];

test("alle Mehrfachwahl-Fragen der App: ein bis drei richtige, gestreut, ohne die Zahl zu verraten", () => {
  const seiten = import.meta.glob("../{belege,konstellation,charakterisierung,monolog,schildern}/*.yaml", {
    query: "?raw",
    import: "default",
    eager: true,
  });
  const fragen = Object.values(seiten).flatMap((s) => mehrfach(parse(s as string)));
  const richtige = fragen.map((f) => f.options!.filter((o) => o.correct).length);
  for (const anzahl of [1, 2, 3]) expect(richtige.filter((n) => n === anzahl).length).toBeGreaterThanOrEqual(3);
  expect(richtige.filter((n) => n < 1 || n > 3)).toEqual([]);
  for (const f of fragen) expect(f.text).not.toMatch(/\b(zwei|drei) (Texte|Sätze|Gedanken|Stellen)\b/);
});
