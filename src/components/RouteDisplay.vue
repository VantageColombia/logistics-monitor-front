<script setup>
defineProps({
  origen: {
    type: String,
    required: true,
  },
  destino: {
    type: String,
    required: true,
  },
  /** Variante grande, usada en el panel de detalle */
  size: {
    type: String,
    default: "sm", // 'sm' | 'lg'
  },
});
</script>

<template>
  <div class="route" :class="`route--${size}`">
    <span class="route__point route__point--origin"></span>
    <span class="route__city">{{ origen }}</span>
    <span class="route__line" aria-hidden="true"></span>
    <span class="route__point route__point--destination"></span>
    <span class="route__city">{{ destino }}</span>
  </div>
</template>

<style scoped>
.route {
  display: flex;
  align-items: center;
  gap: 6px;
  font-family: var(--font-mono);
  font-size: 0.85rem;
  color: var(--color-text);
  min-width: 0;
}

.route__city {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.route__point {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  flex-shrink: 0;
}

.route__point--origin {
  background-color: var(--color-accent);
}

.route__point--destination {
  background-color: var(--color-danger);
}

.route__line {
  flex: 0 0 26px;
  height: 0;
  border-top: 2px dashed var(--color-border);
}

.route--lg {
  font-size: 1.05rem;
  gap: 10px;
}

.route--lg .route__point {
  width: 11px;
  height: 11px;
}

.route--lg .route__line {
  flex: 1 1 60px;
  border-top-width: 2px;
}

.route--lg .route__city {
  font-weight: 600;
  overflow: visible;
}
</style>
