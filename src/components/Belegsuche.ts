// Die Logik von Belegsuche.vue, eigene Komponente dieser App (lernapps/apps#1496, Kapitel Textbelege). K-16
// markingExercise (feste Stellen zum Markieren) und TextMarker (lernapps/deutsch-lesestrategien: Wörter und
// Abschnittsgrenzen) decken „Aussage ↔ Zeile, auch kein Beleg“ nicht ab.
//
// Ein fester Text mit Zeilennummern (gezählt wie in K-16: Leerzeilen trennen Absätze und zählen nicht) und ein Vorrat
// von Aufgaben. Drei Modi:
// - zeile: eine Aussage, Antwort ist die Nummer der Zeile, die sie belegt, oder 0 für „kein Beleg“.
// - aussage: eine Zeile, Antwort ist die Kennung der Aussage, die sie belegt (eine richtige, drei falsche).
// - pruefen: ein Beleg (Aussage, Zitat, Zeile), Antwort ist „passt“, „zeile“ (falsche Zeilenangabe) oder
//   „anderes“ (die Stelle zeigt etwas anderes).

import { fuellen, mischen, zufall } from "./Zufall.ts";

export type Art = "woertlich" | "indirekt" | "keiner";
export type Urteil = "passt" | "zeile" | "anderes";
export type Modus = "zeile" | "aussage" | "pruefen";

export interface Aufgabe {
  /** @verbatim */
  id: string;
  modus: Modus;
  art?: Art | undefined;
  aussage?: string | undefined;
  /** Alle Zeilen, die die Aussage belegen (modus zeile). */
  zeilen?: number[] | undefined;
  /** modus aussage: die gegebene Zeile. */
  zeile?: number | undefined;
  richtig?: string | undefined;
  falsch?: string[] | undefined;
  /** modus pruefen: die angegebene Zeile und das Urteil; bei „passt“ und „anderes“ zeigt `zeile` das Zitat. */
  zitat?: string | undefined;
  angabe?: number | undefined;
  urteil?: Urteil | undefined;
  grund: string;
  /** modus zeile (art keiner) und pruefen: was die Lösung erklärt. */
  loesung?: string | undefined;
}

export interface Texte {
  /** Auftrag je Modus, mit {aussage} oder {zeile}. */
  zeile: string;
  aussage: string;
  pruefen: string;
  keiner: string;
  gewaehlt: string;
  nichts: string;
  zeilename: string;
  belegmarke: string;
  urteile: { id: Urteil; name: string }[];
  falschZeile: string;
  falschIndirekt: string;
  falschKeiner: string;
  falschNicht: string;
  /** Hinweis auf den Textteil, mit {absatz}. */
  ort: string;
  falschAussage: string;
  falschPruefen: string;
  unbeantwortet: string;
  zeilen: string;
}

export interface Props {
  /** Der Text, eine Zeile je Zeile der Ausgabe, Leerzeile zwischen Absätzen. */
  text: string;
  aufgaben: Aufgabe[];
  modus: Modus;
  /** Nur diese Arten (modus zeile), durch Komma getrennt; leer: alle. @verbatim */
  auswahl?: string | undefined;
  texte: Texte;
}

export interface Task {
  aufgabe: string;
  modus: Modus;
  /** modus aussage: die Aussagen zur Wahl, gemischt; "r" ist die richtige. */
  angebote: string[];
  richtig: number | string;
  /** modus zeile: alle richtigen Zeilen, 0 = kein Beleg. */
  zeilen: number[];
}

export type Answer = number | string;

export interface Zeile {
  nr: number;
  absatz: number;
  text: string;
}

/** Die Zeilen des Textes mit Nummer und Absatz. */
export function zeilen(text: string): Zeile[] {
  const aus: Zeile[] = [];
  let absatz = 1;
  let leer = false;
  for (const roh of text.trim().split("\n")) {
    const t = roh.trim();
    if (t === "") {
      leer = true;
      continue;
    }
    if (leer) absatz += 1;
    leer = false;
    aus.push({ nr: aus.length + 1, absatz, text: t });
  }
  return aus;
}

const arten = (auswahl: string | undefined) =>
  (auswahl ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

export function vorrat(props: Props): Aufgabe[] {
  const nur = arten(props.auswahl);
  return props.aufgaben.filter(
    (a) => a.modus === props.modus && (nur.length === 0 || a.art === undefined || nur.includes(a.art)),
  );
}

export function aufgabeVon(props: Props, id: string): Aufgabe | undefined {
  return props.aufgaben.find((a) => a.id === id);
}

export function generate(seed: number, props: Props): Task {
  const liste = vorrat(props);
  // Die Aufgaben in einer festen gemischten Reihenfolge: aufeinanderfolgende Nummern geben verschiedene Aufgaben.
  const folge = mischen(liste, zufall(4711 + liste.length));
  const a = folge[(Math.max(seed, 1) - 1) % folge.length] as Aufgabe;
  const next = zufall(seed);
  if (a.modus === "zeile") {
    const richtige = a.art === "keiner" ? [0] : (a.zeilen ?? []);
    return { aufgabe: a.id, modus: a.modus, angebote: [], richtig: richtige[0] ?? 0, zeilen: richtige };
  }
  if (a.modus === "aussage") {
    const angebote = mischen(["r", "f0", "f1", "f2"].slice(0, 1 + (a.falsch ?? []).length), next);
    return { aufgabe: a.id, modus: a.modus, angebote, richtig: "r", zeilen: [a.zeile ?? 1] };
  }
  return { aufgabe: a.id, modus: a.modus, angebote: [], richtig: a.urteil ?? "passt", zeilen: [] };
}

export function aussageVon(a: Aufgabe, id: string): string {
  return id === "r" ? (a.richtig ?? "") : (a.falsch?.[Number(id.slice(1))] ?? "");
}

export function check(task: Task, answer: Answer | undefined): boolean {
  if (answer === undefined || answer === null) return false;
  if (task.modus === "zeile") return typeof answer === "number" && task.zeilen.includes(answer);
  return answer === task.richtig;
}

export function solution(task: Task): Answer {
  return task.richtig;
}

export function wrong(task: Task): Answer {
  if (task.modus === "zeile") {
    for (let z = 1; z < 100; z++) if (!task.zeilen.includes(z)) return z;
  }
  if (task.modus === "aussage") return task.angebote.find((a) => a !== task.richtig) ?? "";
  return (["passt", "zeile", "anderes"] as const).find((u) => u !== task.richtig) ?? "";
}

export function reason(task: Task, answer: Answer | undefined, props: Props, _lang?: string): string | undefined {
  if (answer === undefined || answer === null || check(task, answer)) return undefined;
  const a = aufgabeVon(props, task.aufgabe);
  if (a === undefined) return undefined;
  const alle = zeilen(props.text);
  if (task.modus === "zeile") {
    const absaetze = [...new Set(task.zeilen.filter((z) => z > 0).map((z) => alle[z - 1]?.absatz ?? 1))].map(
      (n) => `${n}.`,
    );
    // Ein Hinweis auf den Textteil hilft nur, wenn er den Text eingrenzt.
    const ort =
      absaetze.length > 0 && absaetze.length < 3 ? fuellen(props.texte.ort, { absatz: absaetze.join(" oder ") }) : "";
    const werte = { zeile: String(answer), grund: a.grund, ort };
    if (answer === 0) return fuellen(props.texte.falschNicht, werte).trim();
    const vorlage = {
      woertlich: props.texte.falschZeile,
      indirekt: props.texte.falschIndirekt,
      keiner: props.texte.falschKeiner,
    };
    return fuellen(vorlage[a.art ?? "woertlich"], werte).trim();
  }
  if (task.modus === "aussage") return fuellen(props.texte.falschAussage, { zeile: a.zeile ?? 1, grund: a.grund });
  return fuellen(props.texte.falschPruefen, { zeile: a.angabe ?? 1, grund: a.grund });
}

export function unanswered(props: Props, _lang?: string): string {
  return props.texte.unbeantwortet;
}

export function auftrag(task: Task, props: Props): string {
  const a = aufgabeVon(props, task.aufgabe);
  return fuellen(props.texte[task.modus], {
    aussage: a?.aussage ?? "",
    zeile: task.modus === "aussage" ? (a?.zeile ?? 1) : (a?.angabe ?? 1),
    zitat: a?.zitat ?? "",
  });
}

export function describe(task: Task, props: Props, _lang?: string): { task: string; solution: string } {
  const a = aufgabeVon(props, task.aufgabe) as Aufgabe;
  const alle = zeilen(props.text);
  const zeile = (z: number) => `Z. ${z}: ${alle[z - 1]?.text ?? ""}`;
  const text = alle.map((z) => `- ${z.nr}  ${z.text}`);
  const liste =
    task.modus === "aussage"
      ? task.angebote.map((id) => `- ${aussageVon(a, id)}`)
      : task.modus === "pruefen"
        ? props.texte.urteile.map((u) => `- ${u.name}`)
        : [`- ${props.texte.keiner}`];
  const loesung =
    task.modus === "zeile"
      ? task.richtig === 0
        ? `${props.texte.keiner}. ${a.loesung ?? ""}`
        : task.zeilen.map((z) => `- ${zeile(z)}`).join("\n")
      : task.modus === "aussage"
        ? `${aussageVon(a, "r")} (${zeile(a.zeile ?? 1)})`
        : `${props.texte.urteile.find((u) => u.id === a.urteil)?.name ?? ""} ${a.loesung ?? a.grund}`;
  return { task: [auftrag(task, props), "", ...text, "", ...liste].join("\n"), solution: loesung };
}

export const about = {
  task: "Ein Text mit Zeilennummern. Je nach Aufgabe wählt das Kind die Zeile, die eine Aussage belegt (oder „kein Beleg“), die Aussage, die eine Zeile belegt, oder ein Urteil über einen Beleg.",
  answer: "Eine Zeilennummer (0 = kein Beleg), eine Aussage oder ein Urteil.",
  correct: "Richtig, wenn die Stelle die Aussage trägt; alle tragenden Zeilen gelten.",
  mistakes: [
    "Eine Zeile gewählt, aus der man die Aussage nur erschließt oder die etwas anderes zeigt.",
    "Eine Aussage gewählt, die im Text nicht steht.",
  ],
};
