<script setup lang="ts">
// Eine Vorlage für das eigene Buch (lernapps/apps#1489): Felder zum Ausfüllen auf dem Gerät und zum Drucken. Nichts wird
// gespeichert, auch nicht im Browser, und nichts wird gesendet. Keine Übung: Die Komponente meldet keine Antwort.
import { onMounted, useId } from "vue";

defineProps<{
  /** Die Felder des Blatts in dieser Reihenfolge, je mit Überschrift und einer Hilfe. */
  felder: { name: string; hilfe: string; zeilen: number }[];
  drucken: string;
  hinweis: string;
}>();

const id = useId();

// Der Browser ist erst nach dem Einhängen da: Der Build rendert die Seite ohne Fenster.
let druckeBlatt = (): void => {};
onMounted(() => {
  druckeBlatt = () => {
    document.body.classList.add("buchblatt-druck");
    window.print();
    document.body.classList.remove("buchblatt-druck");
  };
});
</script>

<template>
  <div class="buchblatt">
    <p>{{ hinweis }}</p>
    <div v-for="(f, i) in felder" :key="f.name" class="buchblatt-feld">
      <label :for="`${id}-${i}`"
        ><strong>{{ f.name }}</strong> <span>{{ f.hilfe }}</span></label
      >
      <textarea :id="`${id}-${i}`" :rows="f.zeilen" autocomplete="off"></textarea>
    </div>
    <button type="button" class="buchblatt-knopf" @click="druckeBlatt()">{{ drucken }}</button>
  </div>
</template>

<style scoped>
.buchblatt-feld {
  display: grid;
  gap: 0.3rem;
  margin-bottom: 0.75rem;
}
.buchblatt-feld textarea {
  width: 100%;
  font: inherit;
  padding: 0.5rem;
  border: 1px solid var(--page-border);
  border-radius: 0.4rem;
  background: var(--page-surface);
  color: var(--page-text);
}
.buchblatt-knopf {
  min-height: 2.75rem;
  padding: 0.4rem 1rem;
  border: 1px solid var(--page-border);
  border-radius: 0.4rem;
  background: var(--page-accent);
  color: var(--page-on-accent);
  font: inherit;
  cursor: pointer;
}
@media print {
  :global(body.buchblatt-druck *) {
    visibility: hidden;
  }
  :global(body.buchblatt-druck .buchblatt *) {
    visibility: visible;
  }
  :global(body.buchblatt-druck .buchblatt) {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
  }
  .buchblatt-knopf {
    display: none;
  }
}
</style>
