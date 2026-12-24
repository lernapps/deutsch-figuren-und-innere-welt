// Die Rückseite der Figurenkarte: Figurenkarte (K-05, Kopie in diesem Ordner) fest im Modus innen. Eine eigene Hülle,
// weil Figurenkarte.vue den Modus innen nicht in ihrer Prop-Liste führt und als Kopie nicht geändert wird.
import * as karte from "./Figurenkarte.ts";

export type Answer = karte.Answer;
export type Task = karte.Task;
export type Props = Omit<karte.Props, "modus" | "texte"> & { texte: Omit<karte.Texte, "falschEigenschaft"> };

export const voll = (props: Props): karte.Props => ({
  ...props,
  modus: "innen",
  texte: { ...props.texte, falschEigenschaft: "" },
});

export const generate = (seed: number, props: Props) => karte.generate(seed, voll(props));
export const check = karte.check;
export const solution = karte.solution;
export const wrong = karte.wrong;
export const reason = (task: Task, answer: Answer | undefined, props: Props, lang?: string) =>
  karte.reason(task, answer, voll(props), lang);
export const unanswered = (props: Props, lang?: string) => karte.unanswered(voll(props), lang);
export const describe = (task: Task, props: Props, lang?: string) => karte.describe(task, voll(props), lang);

export const about = {
  task: "Rückseite der Figurenkarte: Zu einer Szene mit Leerstelle legt das Kind Kärtchen in die Felder Gedanken, Gefühle und Ziele (Kärtchen antippen, dann Feld). Dann drückt es „Prüfen“.",
  answer: "Je Kärtchen das Feld.",
  correct: "Richtig, wenn jedes Kärtchen in seinem Feld liegt.",
  mistakes: ["Einen Plan für jetzt als Gedanken gelegt.", "Ein Gefühl und einen Gedanken vertauscht."],
};
