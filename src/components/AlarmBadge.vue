<script setup>
import { computed } from "vue";
import { ALARMA_STYLES } from "../constants/status.js";

const props = defineProps({
  nivel: {
    type: String,
    required: true,
  },
  /** Variante compacta: solo el punto de color + texto pequeño, sin fondo */
  compact: {
    type: Boolean,
    default: false,
  },
});

const style = computed(() => ALARMA_STYLES[props.nivel] || ALARMA_STYLES.Normal);
</script>

<template>
  <span v-if="compact" class="alarm alarm--compact" :style="{ color: style.color }">
    <span class="alarm__dot" :style="{ backgroundColor: style.color }"></span>
    {{ nivel }}
  </span>
  <span
    v-else
    class="alarm"
    :style="{ color: style.color, backgroundColor: style.soft }"
  >
    <span class="alarm__dot" :style="{ backgroundColor: style.color }"></span>
    {{ nivel }}
  </span>
</template>

<style scoped>
.alarm {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 0.78rem;
  font-weight: 600;
  white-space: nowrap;
}

.alarm--compact {
  background: none;
  padding: 0;
  font-size: 0.85rem;
}

.alarm__dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  flex-shrink: 0;
}
</style>
