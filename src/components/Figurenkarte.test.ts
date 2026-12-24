import figurenRoh from "../data/monolog-figuren.yaml?raw";
import merkmaleRoh from "../data/monolog-merkmale.yaml?raw";
import { parse } from "yaml";
// Herkunft: lernapps/deutsch-maerchen-fabeln-sagen (Branch work, Commit 1aa11b3), src/components/Figurenkarte.test.ts (K-05).
import { expect, test } from "vite-plus/test";
import { check, describe, generate, reason, solution, wrong, type Figur, type Props } from "./Figurenkarte.ts";

const fuchs: Figur = {
  id: "fuchs",
  name: "Der Fuchs",
  rolle: "haupt",
  stellen: [
    { id: "s1", text: "hat ein rotes Fell", feld: "aussehen", grund: "Das Fell kann man sehen." },
    { id: "s2", text: "lobt den Raben, um an den Käse zu kommen", feld: "eigenschaften", grund: "Er ist listig." },
    { id: "s3", text: "will den Käse haben", feld: "wuensche", grund: "„will“ zeigt einen Wunsch." },
    {
      id: "s4",
      text: "kennt den Raben vom Sehen",
      feld: "beziehungen",
      grund: "Es geht darum, wie er zum Raben steht.",
    },
    { id: "s5", text: "hat einen buschigen Schwanz", feld: "aussehen", grund: "Den Schwanz kann man sehen." },
  ],
  handlungen: [
    {
      id: "h1",
      text: "Der Fuchs lobt die Stimme des Raben, damit der den Käse fallen lässt.",
      passend: ["listig", "schlau", "gerissen"],
      falsch: ["ehrlich", "hilfsbereit", "ängstlich", "faul"],
      grund: "Der Fuchs lobt nicht ehrlich. Er trickst, um etwas zu bekommen.",
    },
  ],
};

const texte: Props["texte"] = {
  aufgabe: "Wohin gehört jede Stelle über {name}?",
  haupt: "Hauptfigur",
  neben: "Nebenfigur",
  felder: [
    { id: "aussehen", name: "Aussehen", frage: "Was kann man sehen?", zeichen: "◼" },
    { id: "eigenschaften", name: "Eigenschaften", frage: "Wie ist die Figur?", zeichen: "●" },
    { id: "wuensche", name: "Wünsche", frage: "Was will sie?", zeichen: "★" },
    { id: "beziehungen", name: "Beziehungen", frage: "Zu wem steht sie wie?", zeichen: "⇄" },
  ],
  ablegen: "hier ablegen",
  vorrat: "Textstellen",
  feld: "Feld {feld}, {n} Kärtchen",
  gelegt: "„{karte}“ liegt in {ziel}",
  zurueck: "„{karte}“ liegt wieder oben",
  falschFeld: "„{stelle}“: {grund}",
  falschEigenschaft: "„{wort}“ passt nicht zu: {handlung} {grund}",
  unbeantwortet: "Leg jede Stelle in ein Feld.",
};

const felder: Props = { modus: "felder", figuren: [fuchs], anzahl: 4, texte };
const eigenschaft: Props = { modus: "eigenschaft", figuren: [fuchs], texte };

test("felder: viele Startwerte, jedes Feld kommt vor, Lösung richtig, falsch falsch", () => {
  for (let seed = 1; seed <= 200; seed++) {
    const task = generate(seed, felder);
    if (task.modus !== "felder") throw new Error("Modus");
    expect(task.stellen.length).toBe(4);
    expect(new Set(Object.values(task.richtig)).size).toBe(4);
    expect(check(task, solution(task))).toBe(true);
    expect(check(task, wrong(task))).toBe(false);
    expect(reason(task, wrong(task), felder)).toMatch(/^„/);
    expect(check(task, undefined)).toBe(false);
  }
});

test("felder: Aussehen statt Eigenschaft wird erklärt", () => {
  const task = {
    modus: "felder" as const,
    figur: "fuchs",
    felder: ["aussehen" as const],
    stellen: ["s1"],
    richtig: { s1: "aussehen" as const },
  };
  expect(reason(task, { s1: "eigenschaften" }, felder)).toBe("„hat ein rotes Fell“: Das Fell kann man sehen.");
});

test("eigenschaft: vier Angebote, jedes passende Wort gilt", () => {
  for (let seed = 1; seed <= 200; seed++) {
    const task = generate(seed, eigenschaft);
    if (task.modus !== "eigenschaft") throw new Error("Modus");
    expect(task.angebote.length).toBe(4);
    expect(new Set(task.angebote).size).toBe(4);
    for (const w of task.passend) expect(check(task, w)).toBe(true);
    expect(check(task, wrong(task))).toBe(false);
    expect(reason(task, "ehrlich", eigenschaft)).toContain("Er trickst");
    expect(describe(task, eigenschaft, "de").task).toContain("Der Fuchs lobt");
  }
});

const urteil: Props = {
  modus: "urteil",
  figuren: [
    {
      ...fuchs,
      urteile: [
        { id: "gut", text: "Ich finde das richtig.", belege: ["s2", "s3"] },
        { id: "schlecht", text: "Ich finde das falsch.", belege: ["s4"] },
      ],
    },
  ],
  texte: { ...texte, falschBeleg: "Welche Stelle stützt „{urteil}“?" },
};

test("urteil: jedes Urteil zählt, jeder passende Beleg gilt, ein unpassender wird mit dem Urteil erklärt", () => {
  for (let seed = 1; seed <= 200; seed++) {
    const task = generate(seed, urteil);
    if (task.modus !== "urteil") throw new Error("Modus");
    expect([...task.urteile].sort()).toEqual(["gut", "schlecht"]);
    for (const [u, belege] of Object.entries(task.belege))
      for (const b of belege) expect(check(task, { urteil: u, beleg: b })).toBe(true);
    expect(check(task, solution(task))).toBe(true);
    expect(check(task, wrong(task))).toBe(false);
    expect(reason(task, { urteil: "gut", beleg: "s4" }, urteil)).toBe("Welche Stelle stützt „Ich finde das richtig.“?");
    expect(reason(task, { urteil: "gut", beleg: "s2" }, urteil)).toBeUndefined();
    expect(describe(task, urteil).solution).toContain("oder");
  }
});

test("Modus innen: nur die Felder der Rückseite, Lösung richtig, falsch falsch", () => {
  const figur: Figur = {
    id: "lea",
    name: "Lea",
    rolle: "haupt",
    stellen: [
      { id: "g1", text: "Ob er es merkt?", feld: "gedanken", grund: "Eine Frage an sich selbst." },
      { id: "g2", text: "Mir ist flau.", feld: "gefuehle", grund: "„flau“ ist ein Gefühl." },
      { id: "g3", text: "Ich lege das Heft zurück.", feld: "ziele", grund: "Ein Plan für jetzt." },
      { id: "a1", text: "trägt eine Mütze", feld: "aussehen", grund: "sichtbar" },
    ],
  };
  const p: Props = { modus: "innen", figuren: [figur], texte };
  for (let seed = 1; seed <= 30; seed++) {
    const t = generate(seed, p);
    if (t.modus !== "felder") throw new Error("falscher Modus");
    expect(t.stellen).not.toContain("a1");
    expect(check(t, solution(t))).toBe(true);
    expect(check(t, wrong(t))).toBe(false);
  }
});

const rueckFiguren = parse(figurenRoh) as Props["figuren"];
const rueck: Props = {
  modus: "innen",
  figuren: rueckFiguren,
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
    falschEigenschaft: "",
    unbeantwortet: "Lege jedes Kärtchen.",
  },
};

test("Rückseite: viele Startwerte, alle drei Felder kommen vor, Lösung richtig, falsch erklärt", () => {
  for (let seed = 1; seed <= 200; seed++) {
    const task = generate(seed, rueck);
    if (task.modus !== "felder") throw new Error("Modus");
    expect(task.stellen.length).toBe(6);
    expect(new Set(Object.values(task.richtig))).toEqual(new Set(["gedanken", "gefuehle", "ziele"]));
    expect(check(task, solution(task))).toBe(true);
    expect(check(task, wrong(task))).toBe(false);
    expect(reason(task, wrong(task), rueck)).toMatch(/^„/);
    expect(describe(task, rueck).solution).toContain("→");
  }
});

test("Rückseite: im Vorrat steht kein Wunsch", () => {
  for (const s of rueckFiguren.flatMap((f) => f.stellen ?? [])) expect(s.text).not.toMatch(/wünsch|wäre gern/i);
});

test("Merkmale: je Entwurf vier verschiedene Angebote, jedes Merkmal gleich oft", () => {
  const entwuerfe = parse(merkmaleRoh) as { merkmal: string; f1: string; f2: string; f3: string }[];
  const angebote = ["Ich-Form", "Präsens", "kein Redebegleitsatz", "sprunghafte Gedanken"];
  for (const e of entwuerfe) expect([e.merkmal, e.f1, e.f2, e.f3].sort()).toEqual([...angebote].sort());
  for (const a of angebote) expect(entwuerfe.filter((e) => e.merkmal === a).length).toBe(entwuerfe.length / 4);
});
