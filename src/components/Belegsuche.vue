<script setup lang="ts">
// Belegsuche: eigene Komponente dieser App, siehe Belegsuche.ts. Der Text steht mit Zeilennummern da (Zahl alle 5
// Zeilen). Im Modus zeile ist jede Zeile ein Knopf, dazu „kein Beleg“; im Modus aussage ist eine Zeile hervorgehoben und
// vier Aussagen stehen darunter; im Modus pruefen steht ein Beleg mit drei Urteilen. Nach „Lösung zeigen“ springt die
// Ansicht zur ersten richtigen Zeile, im Modus pruefen zur Zeile des Zitats (Ereignis „explainer-revealed“ der Laufzeit). „Prüfen“ zeichnet der Explainer.
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from "vue";
import { aufgabeVon, auftrag, aussageVon, generate, zeilen, type Answer, type Urteil } from "./Belegsuche.ts";
import { fuellen } from "./Zufall.ts";

const props = defineProps<{
  /** Der Text, eine Zeile je Zeile der Ausgabe, Leerzeile zwischen Absätzen. */
  text: string;
  aufgaben: {
    /** @verbatim */
    id: string;
    /** @verbatim */
    modus: "zeile" | "aussage" | "pruefen";
    /** @verbatim */
    art?: "woertlich" | "indirekt" | "keiner";
    aussage?: string;
    zeilen?: number[];
    zeile?: number;
    richtig?: string;
    falsch?: string[];
    zitat?: string;
    angabe?: number;
    /** @verbatim */
    urteil?: "passt" | "zeile" | "anderes";
    grund: string;
    loesung?: string;
  }[];
  /** @verbatim */
  modus: "zeile" | "aussage" | "pruefen";
  /** @verbatim */
  auswahl?: string;
  /** Quelle und Lizenz, eine Zeile unter dem Text. */
  credit: string;
  texte: {
    zeile: string;
    aussage: string;
    pruefen: string;
    keiner: string;
    gewaehlt: string;
    nichts: string;
    zeilename: string;
    belegmarke: string;
    urteile: {
      /** @verbatim */
      id: "passt" | "zeile" | "anderes";
      name: string;
    }[];
    falschZeile: string;
    falschIndirekt: string;
    falschKeiner: string;
    falschNicht: string;
    ort: string;
    falschAussage: string;
    falschPruefen: string;
    unbeantwortet: string;
    zeilen: string;
    scrollen: string;
    jede: string;
  };
  seed: number;
  checked: boolean;
}>();
const emit = defineEmits<{ answer: [Answer | undefined] }>();

const task = computed(() => generate(props.seed, props));
const aufgabe = computed(() => aufgabeVon(props, task.value.aufgabe));
const alle = computed(() => zeilen(props.text));
const absaetze = computed(() => {
  const gruppen: (typeof alle.value)[] = [];
  // im Modus aussage reicht der Absatz der gegebenen Zeile: kein Scrollen, keine lange Wiederholung des Textes
  const nur = props.modus === "aussage" ? alle.value[(aufgabe.value?.zeile ?? 1) - 1]?.absatz : undefined;
  for (const z of alle.value.filter((z) => nur === undefined || z.absatz === nur)) {
    const letzte = gruppen.at(-1);
    if (letzte?.[0]?.absatz === z.absatz) letzte.push(z);
    else gruppen.push([z]);
  }
  return gruppen;
});

const wahl = ref<Answer | undefined>(undefined);
const beleg = ref<number[]>([]);
const wurzel = ref<HTMLElement | null>(null);
const kasten = ref<HTMLElement | null>(null);

// Nur der Textkasten scrollt, nie die Seite: so springt nichts weg, wenn die Zeile ins Bild rückt.
function insBild(nr: number): void {
  const k = kasten.value;
  const z = k?.querySelector<HTMLElement>(`[data-zeile="${nr}"]`);
  if (k && z) k.scrollTop = z.offsetTop - k.clientHeight / 2;
}
watch(
  () => props.seed,
  () => {
    wahl.value = undefined;
    beleg.value = [];
    if (kasten.value) kasten.value.scrollTop = 0;
  },
);

function waehlen(a: Answer): void {
  wahl.value = a;
  beleg.value = [];
  emit("answer", a);
}

const stand = computed(() => {
  if (props.modus !== "zeile" || wahl.value === undefined) return props.texte.nichts;
  return wahl.value === 0 ? props.texte.keiner : fuellen(props.texte.gewaehlt, { zeile: wahl.value });
});

function zeige(): void {
  // modus zeile: alle tragenden Zeilen; modus pruefen: die Zeile, in der das Zitat wirklich steht
  const nr =
    task.value.modus === "pruefen"
      ? [aufgabe.value?.zeile ?? 1]
      : task.value.modus === "zeile" && task.value.richtig !== 0
        ? task.value.zeilen
        : [];
  if (nr.length === 0) return;
  beleg.value = nr;
  void nextTick(() => insBild(nr[0] ?? 1));
}

let huelle: Element | null = null;
onMounted(() => {
  huelle = wurzel.value?.closest(".explainer-component") ?? null;
  huelle?.addEventListener("explainer-revealed", zeige);
});
onBeforeUnmount(() => huelle?.removeEventListener("explainer-revealed", zeige));
</script>

<template>
  <div ref="wurzel" class="beleg">
    <p class="beleg-auftrag">{{ auftrag(task, props) }}</p>
    <div
      ref="kasten"
      class="beleg-text"
      :class="{ 'beleg-kasten': modus !== 'aussage' }"
      role="group"
      :tabindex="modus === 'zeile' ? undefined : 0"
      :aria-label="texte.zeilen"
    >
      <div v-for="(gruppe, i) in absaetze" :key="i" class="beleg-absatz">
        <template v-for="z in gruppe" :key="z.nr">
          <component
            :is="modus === 'zeile' ? 'button' : 'p'"
            :type="modus === 'zeile' ? 'button' : undefined"
            class="beleg-zeile"
            :class="{
              'beleg-wahl': modus === 'zeile' && wahl === z.nr,
              'beleg-gegeben': modus === 'aussage' && aufgabe?.zeile === z.nr,
              'beleg-richtig': beleg.includes(z.nr),
            }"
            :aria-pressed="modus === 'zeile' ? wahl === z.nr : undefined"
            :data-zeile="z.nr"
            @click="modus === 'zeile' && waehlen(z.nr)"
          >
            <span class="beleg-nr" :class="{ 'beleg-still': z.nr % 5 !== 0 }">
              <span class="beleg-sr">{{ fuellen(texte.zeilename, { zeile: z.nr }) }}: </span
              ><span aria-hidden="true">{{ z.nr }}</span>
            </span>
            <span
              >{{ z.text }}<span v-if="beleg.includes(z.nr)" class="beleg-marke"> ◀ {{ texte.belegmarke }}</span></span
            >
          </component>
        </template>
      </div>
    </div>
    <p v-if="modus !== 'aussage'" class="beleg-hinweis">{{ texte.scrollen }}</p>
    <p v-if="beleg.length > 1" class="beleg-hinweis">{{ texte.jede }}</p>
    <p class="beleg-credit">{{ credit }}</p>
    <template v-if="modus === 'zeile' && (!auswahl || auswahl.includes('keiner'))">
      <button type="button" class="beleg-knopf" :aria-pressed="wahl === 0" @click="waehlen(0)">
        {{ texte.keiner }}
      </button>
      <p class="beleg-stand" aria-live="polite">{{ stand }}</p>
    </template>
    <p v-else-if="modus === 'zeile'" class="beleg-stand" aria-live="polite">{{ stand }}</p>
    <div v-else class="beleg-angebote" role="radiogroup" :aria-label="auftrag(task, props)">
      <template v-if="modus === 'aussage'">
        <label v-for="id in task.angebote" :key="id" class="beleg-angebot">
          <input type="radio" :name="`beleg-${seed}`" :checked="wahl === id" @change="waehlen(id)" />
          <span>{{ aufgabe && aussageVon(aufgabe, id) }}</span>
        </label>
      </template>
      <template v-else>
        <label v-for="u in texte.urteile" :key="u.id" class="beleg-angebot">
          <input type="radio" :name="`beleg-${seed}`" :checked="wahl === u.id" @change="waehlen(u.id as Urteil)" />
          <span>{{ u.name }}</span>
        </label>
      </template>
    </div>
  </div>
</template>

<style scoped>
.beleg-auftrag {
  font-weight: 700;
}

.beleg-kasten {
  position: relative;
  max-height: 28rem;
  overflow-y: auto;
  padding: 0.25rem;
  border: 1px solid var(--page-border);
  border-radius: 0.4rem;
}

.beleg-absatz {
  margin: 0 0 0.75rem;
}

.beleg-zeile {
  display: grid;
  grid-template-columns: 2rem 1fr;
  gap: 0.5rem;
  width: 100%;
  margin: 0;
  padding: 0.25rem 0.25rem;
  border: 2px solid transparent;
  border-radius: 0.3rem;
  background: none;
  color: var(--page-text);
  font: inherit;
  text-align: left;
}

button.beleg-zeile {
  min-height: 2.25rem;
  cursor: pointer;
}

button.beleg-zeile:hover {
  border-color: var(--page-border);
}

.beleg-wahl,
button.beleg-wahl:hover {
  border-color: var(--page-accent);
  background: var(--page-surface);
}

.beleg-gegeben {
  border-color: var(--page-accent);
  background: var(--page-surface);
  font-weight: 700;
}

.beleg-richtig {
  border-style: double;
  border-width: 4px;
  border-color: var(--page-text);
}

.beleg-nr {
  color: var(--page-muted);
  text-align: right;
}

.beleg-still [aria-hidden] {
  visibility: hidden;
}

.beleg-sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

.beleg-marke {
  font-weight: 700;
}

.beleg-credit,
.beleg-hinweis,
.beleg-stand {
  color: var(--page-muted);
  font-size: 0.9rem;
}

.beleg-knopf {
  min-height: 2.75rem;
  padding: 0.4rem 0.9rem;
  border: 1px solid var(--page-border);
  border-radius: 0.4rem;
  background: var(--page-surface);
  color: var(--page-text);
  font: inherit;
  cursor: pointer;
}

.beleg-knopf[aria-pressed="true"] {
  border: 3px solid var(--page-accent);
  font-weight: 700;
}

.beleg-angebote {
  display: grid;
  gap: 0.4rem;
}

.beleg-angebot {
  display: flex;
  gap: 0.6rem;
  align-items: center;
  min-height: 2.75rem;
}
</style>
