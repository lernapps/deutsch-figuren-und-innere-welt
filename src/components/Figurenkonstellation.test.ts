import { expect, test } from "vite-plus/test";
import { parse } from "yaml";
import {
  check,
  describe,
  fehler,
  generate,
  reason,
  solution,
  wrong,
  type Answer,
  type Props,
} from "./Figurenkonstellation.ts";
import { zeilen } from "./Belegsuche.ts";
import seifenkiste from "../texts/konstellation-seifenkiste.md?raw";
import grossvater from "../texts/konstellation-grossvater.md?raw";
import bilderDatei from "../data/konstellation-bilder.yaml?raw";
import artenDatei from "../data/konstellation-arten.yaml?raw";

const bilder = parse(bilderDatei) as Props["bilder"];
const arten = parse(artenDatei) as Props["arten"];
const texte = {
  zeilename: "Z. {zeile}",
  falschArt: "art {a} {b} Z. {zeile}",
  falschRichtung: "richtung {a} {b} Z. {zeile}",
  zuviel: "zuviel {a} {b}",
  fehlt: "fehlt {a} {b} Z. {zeile}",
  gleich: "gleich {a} {b}",
  unbeantwortet: "Setz einen Pfeil.",
} as Props["texte"];
const props = (auswahl: string): Props => ({ bilder, arten, auswahl, texte });
const AUFGABEN = ["trio", "alle", "vorher,nachher"];

test.each(AUFGABEN)("%s: Lösung richtig, falsche Antwort mit Grund", (auswahl) => {
  const p = props(auswahl);
  for (let seed = 1; seed <= 50; seed++) {
    const t = generate(seed, p);
    expect(generate(seed, p)).toEqual(t);
    expect(check(t, solution(t))).toBe(true);
    expect(check(t, wrong(t))).toBe(false);
    expect(reason(t, wrong(t), p)).toContain("Z. ");
    expect(describe(t, p).solution).toBeTruthy();
    for (const b of t.bilder) {
      // nie die Reihenfolge der Daten (bei zwei Bildern zählt das erste)
      expect(t.bilder[0]?.figuren).not.toEqual(bilder.find((x) => x.id === t.bilder[0]?.id)?.figuren.map((f) => f.id));
      expect(b.figuren.length).toBeGreaterThanOrEqual(3);
      expect(b.figuren.length).toBeLessThanOrEqual(6);
    }
  }
});

test("jede vertretbare Art und bei egal jede Richtung gilt, die Reihenfolge ungerichteter Pfeile ist frei", () => {
  for (const auswahl of AUFGABEN) {
    const t = generate(3, props(auswahl));
    for (const b of t.bilder) {
      for (const soll of b.pfeile) {
        for (const art of soll.arten) {
          const antwort = solution(t);
          const rest = (antwort[b.id] ?? []).filter((x) => !(x.von === soll.von && x.zu === soll.zu));
          const richtungFrei = (art !== "verliebt" && art !== "abhaengig") || soll.egal === true;
          for (const [von, zu] of richtungFrei
            ? [
                [soll.von, soll.zu],
                [soll.zu, soll.von],
              ]
            : [[soll.von, soll.zu]]) {
            antwort[b.id] = [...rest, { von: von as string, zu: zu as string, art }];
            // Nur eine unveränderte Beziehung im Wandel wird abgelehnt.
            expect(fehler(t, antwort).filter((f) => f.typ !== "gleich")).toEqual([]);
          }
        }
      }
    }
  }
});

test("typische Fehler bekommen eigene Rückmeldungen, ohne die Lösung zu nennen", () => {
  const p = props("trio");
  const t = generate(1, p);
  const basis = () => solution(t)["trio"] ?? [];
  const falsch = (liste: Answer[string]) => reason(t, { trio: liste }, p) ?? "";
  // Richtung verkehrt
  const verkehrt = basis().map((x) => (x.art === "verliebt" ? { von: x.zu, zu: x.von, art: x.art } : x));
  expect(check(t, { trio: verkehrt })).toBe(false);
  expect(falsch(verkehrt)).toBe("richtung Jonas Aylin Z. 18");
  expect(falsch(basis().slice(1))).toBe("fehlt Rosa Aylin Z. 13");
  expect(falsch([...basis(), { von: "rosa", zu: "aylin", art: "verwandt" }])).toBe("zuviel Rosa Aylin");
  expect(check(t, undefined)).toBe(false);
});

test("Wandel: gleiche Pfeile vorher und nachher gelten nicht", () => {
  // Eigene Kopie der Bilder, in der „abhängig“ in beiden gilt: sonst scheitert die gleiche Antwort schon an der Art.
  const p = props("vorher,nachher");
  for (const bild of (p.bilder = structuredClone(bilder))) {
    if (bild.id === "nachher") for (const x of bild.pfeile) if (x.wandel) x.arten = [...x.arten, "abhaengig"];
  }
  const t = generate(1, p);
  const gleich = [
    { von: "opa", zu: "sohn", art: "abhaengig" },
    { von: "opa", zu: "frau", art: "abhaengig" },
  ];
  expect(check(t, { vorher: gleich, nachher: gleich })).toBe(false);
  expect(reason(t, { vorher: gleich, nachher: gleich }, p)).toBe("gleich Großvater Sohn");
});

test("jede Zeilenangabe zeigt auf die Stelle im Text", () => {
  const stelle = (md: string, z: number) => zeilen(md.split("---\n")[2] ?? "")[z - 1]?.text ?? "";
  const erwartet: Record<string, Record<number, string>> = {
    seifenkiste: {
      3: "ohne seine Werkbank",
      8: "Streit um den Zaun",
      13: "erzählten die beiden sich alles",
      17: "nur einer konnte",
      18: "Aylin wurde rot",
      21: "Bruder Paul",
    },
    grossvater: {
      8: "Sohn und dessen Frau",
      10: "hinter den Ofen",
      18: "schalt",
      28: "Mann und Frau",
      30: "an den Tisch",
      31: "mitessen",
    },
  };
  for (const b of bilder) {
    const grimm = b.id === "vorher" || b.id === "nachher";
    for (const pf of b.pfeile) {
      const soll = erwartet[grimm ? "grossvater" : "seifenkiste"]?.[pf.zeile];
      expect(soll, `${b.id} Z. ${pf.zeile}`).toBeTruthy();
      expect(stelle(grimm ? grossvater : seifenkiste, pf.zeile)).toContain(soll);
    }
  }
});
