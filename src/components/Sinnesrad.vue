<script setup lang="ts">
// Sinnesrad: eigene Komponente dieser App, siehe Sinnesrad.ts. Oben die Wendungen, darunter die fünf Felder mit Zeichen
// und Wort. Das Kind tippt eine Wendung an und dann ein Feld (oder die Ziffer 1 bis 5); eine gelegte Wendung steht in
// ihrem Feld, antippen schickt sie zurück. „Prüfen“ zeichnet der Explainer.
import { computed, nextTick, ref, watch } from "vue";
import { check, erklaerung, generate, wendungVon, type Answer } from "./Sinnesrad.ts";
import { fuellen } from "./Zufall.ts";

const props = defineProps<{
  wendungen: {
    /** @verbatim */
    id: string;
    text: string;
    absurd?: boolean;
    sinne: {
      /** @verbatim */
      sinn: string;
      wort: string;
    }[];
  }[];
  texte: {
    aufgabe: string;
    felder: {
      /** @verbatim */
      id: string;
      name: string;
      man: string;
    }[];
    vorrat: string;
    feld: string;
    leer: string;
    gelegt: string;
    zurueck: string;
    falsch: string;
    unbeantwortet: string;
    richtig: string;
    erklaerung: string;
    und: string;
    oder: string;
  };
  seed: number;
  checked: boolean;
}>();
const emit = defineEmits<{ answer: [Answer | undefined] }>();

// Zeichen je Sinn (eigene Zeichnung): Auge, Ohr, Nase, Mund mit Zunge, Hand. Das Wort steht immer dabei.
const zeichen: Record<string, string> = {
  sehen: "M2 12C6 5 18 5 22 12C18 19 6 19 2 12ZM12 9a3 3 0 1 0 0 6a3 3 0 1 0 0-6",
  hören: "M7 9a6 6 0 1 1 10 5c-2 2-2 3-3 5s-4 3-6 0M10 10a3 3 0 0 1 5-1c1 2-2 2-2 4",
  riechen: "M13 3c0 6 5 9 5 13c0 3-3 3-4 2c-1 2-4 2-5 0c-2 1-4 0-3-3",
  schmecken: "M3 9c3-3 6-3 9-1c3-2 6-2 9 1c-3 4-15 4-18 0ZM8 12v4a4 4 0 0 0 8 0v-4M12 13v4",
  fühlen:
    "M7 13V6a1.5 1.5 0 0 1 3 0v5V4a1.5 1.5 0 0 1 3 0v7V5a1.5 1.5 0 0 1 3 0v7V8a1.5 1.5 0 0 1 3 0v7c0 4-3 7-7 7s-5-2-8-8c0-2 2-2 3 1",
};

const task = computed(() => generate(props.seed, props));
const text = (id: string) => wendungVon(props, id)?.text ?? id;

const gelegt = ref<Answer>({});
const gewaehlt = ref<string | undefined>(undefined);
const meldung = ref("");
const wurzel = ref<HTMLElement | null>(null);

const frei = computed(() => task.value.wendungen.filter((id) => gelegt.value[id] === undefined));
const in_ = (sinn: string) => task.value.wendungen.filter((id) => gelegt.value[id] === sinn);

// Nur eine neue Aufgabennummer leert die Eingabe (sonst verschwindet sie beim „Prüfen“).
watch(
  () => props.seed,
  () => {
    gelegt.value = {};
    gewaehlt.value = undefined;
    meldung.value = "";
  },
);
watch(
  () => props.checked,
  (geprueft) => {
    if (geprueft) meldung.value = "";
  },
);

function melden(): void {
  const alle = task.value.wendungen.every((id) => gelegt.value[id] !== undefined);
  emit("answer", alle ? { ...gelegt.value } : undefined);
}

function fokus(selektor: string): void {
  void nextTick(() => wurzel.value?.querySelector<HTMLElement>(selektor)?.focus());
}

function ablegen(sinn: string): void {
  const id = gewaehlt.value;
  if (id === undefined) return;
  gelegt.value = { ...gelegt.value, [id]: sinn };
  gewaehlt.value = undefined;
  const feld = props.texte.felder.find((f) => f.id === sinn)?.name ?? sinn;
  meldung.value = fuellen(props.texte.gelegt, { wendung: text(id), feld });
  melden();
  fokus(".rad-vorrat button, .rad-gelegt");
}

function zuruecklegen(id: string): void {
  const rest = { ...gelegt.value };
  delete rest[id];
  gelegt.value = rest;
  meldung.value = fuellen(props.texte.zurueck, { wendung: text(id) });
  melden();
  fokus(`[data-wendung="${CSS.escape(id)}"]`);
}

function taste(e: KeyboardEvent): void {
  if (e.key === "Escape") gewaehlt.value = undefined;
  const feld = props.texte.felder[Number(e.key) - 1];
  if (gewaehlt.value !== undefined && feld !== undefined) {
    e.preventDefault();
    ablegen(feld.id);
  }
}

const erklaerungen = computed(() =>
  props.checked && check(task.value, gelegt.value)
    ? task.value.wendungen.flatMap((id) => {
        const w = wendungVon(props, id);
        return w ? [{ id, satz: erklaerung(w, props.texte) }] : [];
      })
    : [],
);
</script>

<template>
  <div ref="wurzel" class="rad" @keydown="taste">
    <p class="rad-auftrag">{{ texte.aufgabe }}</p>
    <div class="rad-vorrat" role="group" :aria-label="texte.vorrat">
      <p class="rad-label">{{ texte.vorrat }}</p>
      <ul>
        <li v-for="id in frei" :key="id">
          <button
            type="button"
            class="rad-wendung"
            :data-wendung="id"
            :aria-pressed="gewaehlt === id"
            @click="gewaehlt = gewaehlt === id ? undefined : id"
          >
            {{ text(id) }}
          </button>
        </li>
      </ul>
    </div>
    <ol class="rad-felder">
      <li v-for="(f, i) in texte.felder" :key="f.id">
        <button
          type="button"
          class="rad-feld"
          :data-feld="f.id"
          :disabled="gewaehlt === undefined"
          @click="ablegen(f.id)"
        >
          <svg viewBox="0 0 24 24" width="32" height="32" aria-hidden="true">
            <path :d="zeichen[f.id]" />
          </svg>
          <span class="rad-name"
            ><span class="rad-ziffer" aria-hidden="true">{{ i + 1 }}</span> {{ f.name }}</span
          >
          <span class="rad-unsichtbar">{{ fuellen(texte.feld, { name: f.name, n: in_(f.id).length }) }}</span>
          <span v-if="in_(f.id).length === 0" class="rad-leer">{{ texte.leer }}</span>
        </button>
        <ul v-if="in_(f.id).length > 0">
          <li v-for="id in in_(f.id)" :key="id">
            <button type="button" class="rad-wendung rad-gelegt" @click="zuruecklegen(id)">{{ text(id) }}</button>
          </li>
        </ul>
      </li>
    </ol>
    <p class="rad-meldung" aria-live="polite">{{ meldung }}</p>
    <div v-if="erklaerungen.length > 0" class="rad-erklaerung">
      <p>
        <strong>{{ texte.richtig }}</strong>
      </p>
      <ul>
        <li v-for="e in erklaerungen" :key="e.id">{{ e.satz }}</li>
      </ul>
    </div>
  </div>
</template>

<style scoped>
.rad-auftrag,
.rad-label {
  font-weight: 700;
}

.rad-vorrat ul,
.rad-felder,
.rad-felder ul {
  list-style: none;
  margin: 0;
  padding: 0;
}

.rad-vorrat {
  margin: 0 0 1rem;
  min-height: 2.75rem;
}

.rad-vorrat ul {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.rad-felder {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(7rem, 1fr));
  gap: 0.5rem;
  align-items: start;
}

.rad-felder > li,
.rad-felder ul {
  display: grid;
  gap: 0.4rem;
  min-width: 0;
}

.rad-wendung,
.rad-feld {
  min-height: 2.75rem;
  padding: 0.4rem 0.6rem;
  border: 1px solid var(--page-border);
  border-radius: 0.4rem;
  background: var(--page-surface);
  color: var(--page-text);
  font: inherit;
  text-align: left;
  overflow-wrap: anywhere;
  cursor: pointer;
}

.rad-wendung[aria-pressed="true"] {
  background: var(--page-accent);
  color: var(--page-on-accent);
  border-color: var(--page-accent);
  outline: 3px solid var(--page-accent);
  outline-offset: 2px;
}

.rad-feld {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  border: 2px dashed var(--page-border);
  text-align: center;
}

.rad-feld:disabled {
  cursor: default;
}

.rad-feld path {
  fill: none;
  stroke: currentColor;
  stroke-width: 1.5;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.rad-name {
  font-weight: 700;
}

.rad-ziffer,
.rad-leer,
.rad-meldung {
  color: var(--page-muted);
}

.rad-ziffer {
  margin-right: 0.25rem;
  font-weight: 400;
}

.rad-unsichtbar {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

.rad-meldung {
  min-height: 1.5rem;
}

.rad-erklaerung {
  border: 2px solid var(--page-border);
  border-radius: 0.5rem;
  padding: 0 0.75rem;
}
</style>
