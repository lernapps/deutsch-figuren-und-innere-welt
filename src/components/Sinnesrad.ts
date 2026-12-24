// Die Logik von Sinnesrad.vue, eigene Komponente dieser App (lernapps/apps#1496, Kapitel Schildern).
//
// Ein kuratierter Vorrat an Wendungen, jede mit ihrem Sinn oder zwei Sinnen und dem Wort, das den Sinn trägt. Eine
// Aufgabe zieht fünf bis acht Wendungen, etwa jede siebte davon absurd. Antwort: je Wendung der Sinn. Bei zwei Sinnen
// gilt jeder von beiden.

import { fuellen, mischen, zufall } from "./Zufall.ts";

export interface Wendung {
  /** @verbatim */
  id: string;
  text: string;
  absurd?: boolean | undefined;
  sinne: {
    /** @verbatim */
    sinn: string;
    wort: string;
  }[];
}

export interface Feld {
  /** @verbatim */
  id: string;
  name: string;
  /** Für die Erklärung: „hört man“. */
  man: string;
}

export interface Texte {
  aufgabe: string;
  felder: Feld[];
  vorrat: string;
  /** Name eines Feldes für Screenreader, mit {name} und {n}. */
  feld: string;
  leer: string;
  gelegt: string;
  zurueck: string;
  /** Rückmeldung mit {wendung}, {feld}, {wort}, {n} (Zahl der falschen Wendungen). */
  falsch: string;
  unbeantwortet: string;
  /** Überschrift der Erklärungen nach einer richtigen Antwort. */
  richtig: string;
  /** Eine Erklärung, mit {wort} und {man}. */
  erklaerung: string;
  /** Verbindet zwei Wörter oder zwei Sinne: „und“ bzw. „oder“. */
  und: string;
  oder: string;
}

export interface Props {
  wendungen: Wendung[];
  texte: Texte;
}

export interface Task {
  wendungen: string[];
  /** Je Wendung die richtigen Sinne. */
  richtig: Record<string, string[]>;
}

export type Answer = Record<string, string>;

export function wendungVon(props: Props, id: string): Wendung | undefined {
  return props.wendungen.find((w) => w.id === id);
}

export function generate(seed: number, props: Props): Task {
  const next = zufall(seed);
  const n = 5 + Math.floor(next() * 4);
  const wahl: Wendung[] = [];
  // Höchstens zwei Wendungen mit demselben ersten Sinn: so kommen in jeder Aufgabe mindestens drei Sinne vor.
  const nimm = (w: Wendung) => {
    const sinn = w.sinne[0]?.sinn;
    if (wahl.length < n && !wahl.includes(w) && wahl.filter((x) => x.sinne[0]?.sinn === sinn).length < 2) wahl.push(w);
  };
  // Eine absurde Wendung mit der Wahrscheinlichkeit n/7: im Mittel etwa jede siebte.
  const absurde = mischen(
    props.wendungen.filter((w) => w.absurd),
    next,
  );
  if (next() < n / 7 && absurde[0]) nimm(absurde[0]);
  for (const w of mischen(
    props.wendungen.filter((w) => !w.absurd),
    next,
  ))
    nimm(w);
  const gemischt = mischen(wahl, next);
  return {
    wendungen: gemischt.map((w) => w.id),
    richtig: Object.fromEntries(gemischt.map((w) => [w.id, w.sinne.map((s) => s.sinn)])),
  };
}

export function check(task: Task, answer: Answer | undefined): boolean {
  if (answer === undefined || answer === null) return false;
  return task.wendungen.every((id) => (task.richtig[id] ?? []).includes(answer[id] ?? ""));
}

export function solution(task: Task): Answer {
  return Object.fromEntries(task.wendungen.map((id) => [id, task.richtig[id]?.[0] ?? ""]));
}

export function wrong(task: Task): Answer {
  const antwort = solution(task);
  const erste = task.wendungen[0] as string;
  antwort[erste] = Object.values(solution(task)).find((s) => !(task.richtig[erste] ?? []).includes(s)) ?? "";
  return antwort;
}

/** Die Erklärung zu einer Wendung: „knistert“ hört man. */
export function erklaerung(w: Wendung, texte: Texte): string {
  return w.sinne
    .map((s) =>
      fuellen(texte.erklaerung, { wort: s.wort, man: texte.felder.find((f) => f.id === s.sinn)?.man ?? s.sinn }),
    )
    .join(` ${texte.und} `);
}

export function reason(task: Task, answer: Answer | undefined, props: Props, _lang?: string): string | undefined {
  if (answer === undefined || answer === null) return undefined;
  const falsche = task.wendungen.filter((id) => !(task.richtig[id] ?? []).includes(answer[id] ?? ""));
  const w = wendungVon(props, falsche[0] ?? "");
  if (w === undefined) return undefined;
  return fuellen(props.texte.falsch, {
    wendung: w.text,
    feld: props.texte.felder.find((f) => f.id === answer[w.id])?.name ?? "–",
    wort: w.sinne.map((s) => s.wort).join(`“ ${props.texte.und} „`),
    n: falsche.length,
  });
}

export function unanswered(props: Props, _lang?: string): string {
  return props.texte.unbeantwortet;
}

export function describe(task: Task, props: Props, _lang?: string): { task: string; solution: string } {
  const name = (id: string) => props.texte.felder.find((f) => f.id === id)?.name ?? id;
  const wendungen = task.wendungen.map((id) => wendungVon(props, id) as Wendung);
  return {
    task: [
      props.texte.aufgabe,
      "",
      props.texte.felder.map((f) => f.name).join(" · "),
      "",
      ...wendungen.map((w) => `- ${w.text}`),
    ].join("\n"),
    solution: wendungen
      .map(
        (w) =>
          `- ${w.text} → ${w.sinne.map((s) => name(s.sinn)).join(` ${props.texte.oder} `)}: ${erklaerung(w, props.texte)}`,
      )
      .join("\n"),
  };
}

export const about = {
  task: "Sinnesrad: Fünf bis acht Wendungen stehen zur Wahl, darunter die Felder sehen, hören, riechen, schmecken, fühlen. Das Kind tippt eine Wendung an und dann ein Feld (oder die Ziffer 1 bis 5). Dann drückt es „Prüfen“.",
  answer: "Je Wendung ein Sinn.",
  correct: "Richtig, wenn jede Wendung in einem Feld liegt, dessen Sinn sie anspricht; bei zwei Sinnen gilt jeder.",
  mistakes: ["Eine Wendung dem Ding statt dem Wort nach einsortiert, zum Beispiel alles beim Essen zu schmecken."],
};
