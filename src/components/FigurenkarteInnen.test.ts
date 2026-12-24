import { expect, test } from "vite-plus/test";
import { parse } from "yaml";
import figurenRoh from "../data/monolog-figuren.yaml?raw";
import merkmaleRoh from "../data/monolog-merkmale.yaml?raw";
import { check, describe, generate, reason, solution, wrong, type Props } from "./FigurenkarteInnen.ts";

const figuren = parse(figurenRoh) as Props["figuren"];
const props: Props = {
  figuren,
  anzahl: 6,
  texte: {
    aufgabe: "Was geht in {name} vor?",
    haupt: "Hauptfigur",
    neben: "Nebenfigur",
    felder: [
      { id: "gedanken", name: "Gedanken", frage: "Was denkt sie?", zeichen: "◆" },
      { id: "gefuehle", name: "Gefühle", frage: "Was fühlt sie?", zeichen: "●" },
      { id: "ziele", name: "Ziele", frage: "Was nimmt sie sich jetzt vor?", zeichen: "▶" },
    ],
    ablegen: "hier ablegen",
    vorrat: "Kärtchen",
    feld: "Feld {feld}, {n}",
    gelegt: "{karte} {ziel}",
    zurueck: "{karte}",
    falschFeld: "„{stelle}“ {grund}",
    unbeantwortet: "Lege jedes Kärtchen.",
  },
};

test("Rückseite: viele Startwerte, alle drei Felder kommen vor, Lösung richtig, falsch erklärt", () => {
  for (let seed = 1; seed <= 200; seed++) {
    const task = generate(seed, props);
    if (task.modus !== "felder") throw new Error("Modus");
    expect(task.stellen.length).toBe(6);
    expect(new Set(Object.values(task.richtig))).toEqual(new Set(["gedanken", "gefuehle", "ziele"]));
    expect(check(task, solution(task))).toBe(true);
    expect(check(task, wrong(task))).toBe(false);
    expect(reason(task, wrong(task), props)).toMatch(/^„/);
    expect(describe(task, props).solution).toContain("→");
  }
});

test("Rückseite: im Vorrat steht kein Wunsch", () => {
  for (const s of figuren.flatMap((f) => f.stellen ?? [])) expect(s.text).not.toMatch(/wünsch|wäre gern/i);
});

test("Merkmale: je Entwurf vier verschiedene Angebote, jedes Merkmal gleich oft", () => {
  const entwuerfe = parse(merkmaleRoh) as { merkmal: string; f1: string; f2: string; f3: string }[];
  const angebote = ["Ich-Form", "Präsens", "kein Redebegleitsatz", "sprunghafte Gedanken"];
  for (const e of entwuerfe) expect([e.merkmal, e.f1, e.f2, e.f3].sort()).toEqual([...angebote].sort());
  for (const a of angebote) expect(entwuerfe.filter((e) => e.merkmal === a).length).toBe(entwuerfe.length / 4);
});
