<script setup>
import { computed } from "vue";
import { ESTADO_STYLES } from "../constants/status.js";

const props = defineProps({
  estado: {
    type: String,
    required: true,
  },
});

const style = computed(() => ESTADO_STYLES[props.estado] || ESTADO_STYLES.Pendiente);
</script>

<template>
  <span
    class="badge"
    :style="{ color: style.color, backgroundColor: style.soft }"
  >
    <span class="badge__dot" :style="{ backgroundColor: style.color }"></span>
    {{ estado }}
  </span>
</template>

<style scoped>
.badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 0.78rem;
  font-weight: 600;
  white-space: nowrap;
}

.badge__dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  flex-shrink: 0;
}
</style>
