<script setup lang="ts">
// Die Rückseite der Figurenkarte: reicht alles an Figurenkarte.vue weiter, fest im Modus innen.
import Figurenkarte from "./Figurenkarte.vue";
import type { Answer } from "./FigurenkarteInnen.ts";

defineProps<{
  figuren: {
    /** @verbatim */
    id: string;
    name: string;
    rolle: "haupt" | "neben";
    stellen: {
      /** @verbatim */
      id: string;
      text: string;
      feld: "gedanken" | "gefuehle" | "ziele";
      grund: string;
    }[];
  }[];
  anzahl?: number;
  texte: {
    aufgabe: string;
    haupt: string;
    neben: string;
    felder: {
      id: "gedanken" | "gefuehle" | "ziele";
      name: string;
      frage: string;
      zeichen: string;
    }[];
    ablegen: string;
    vorrat: string;
    feld: string;
    gelegt: string;
    zurueck: string;
    falschFeld: string;
    unbeantwortet: string;
  };
  seed: number;
  checked: boolean;
}>();
const emit = defineEmits<{ answer: [Answer | undefined] }>();

// Figurenkarte.vue kennt „innen“ in ihrem Typ noch nicht; ihre Logik (Figurenkarte.ts) schon.
const modus = "innen" as string as "felder";
</script>

<template>
  <Figurenkarte
    :modus="modus"
    :figuren="figuren"
    :anzahl="anzahl ?? 6"
    :texte="{ ...texte, falschEigenschaft: '' }"
    :seed="seed"
    :checked="checked"
    @answer="(antwort: Answer | undefined) => emit('answer', antwort)"
  />
</template>
