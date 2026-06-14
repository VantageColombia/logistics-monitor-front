<script setup>
import { computed } from "vue";

const props = defineProps({
  services: {
    type: Array,
    required: true,
  },
});

/**
 * Todos los indicadores se calculan a partir de la lista completa
 * de servicios recibida desde la API (sin filtros aplicados),
 * tal como pide el requerimiento del dashboard.
 */
const kpis = computed(() => {
  const total = props.services.length;
  const activos = props.services.filter((s) => s.estado === "Activo").length;
  const enAlarma = props.services.filter((s) => s.estado === "En alarma").length;
  const finalizados = props.services.filter((s) => s.estado === "Finalizado").length;

  return [
    {
      key: "total",
      label: "Total de servicios",
      value: total,
      accent: "var(--color-text)",
    },
    {
      key: "activos",
      label: "Servicios activos",
      value: activos,
      accent: "var(--color-accent)",
    },
    {
      key: "alarma",
      label: "En alarma",
      value: enAlarma,
      accent: "var(--color-danger)",
    },
    {
      key: "finalizados",
      label: "Finalizados",
      value: finalizados,
      accent: "var(--color-neutral)",
    },
  ];
});
</script>

<template>
  <section class="kpis" aria-label="Indicadores generales">
    <article v-for="kpi in kpis" :key="kpi.key" class="kpi-card">
      <span class="kpi-card__bar" :style="{ backgroundColor: kpi.accent }"></span>
      <div class="kpi-card__body">
        <p class="kpi-card__value" :style="{ color: kpi.accent }">{{ kpi.value }}</p>
        <p class="kpi-card__label">{{ kpi.label }}</p>
      </div>
    </article>
  </section>
</template>

<style scoped>
.kpis {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 14px;
  padding: 20px 24px 0;
}

.kpi-card {
  position: relative;
  display: flex;
  align-items: stretch;
  gap: 14px;
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: 16px 18px;
  overflow: hidden;
}

.kpi-card__bar {
  width: 3px;
  border-radius: 4px;
  flex-shrink: 0;
}

.kpi-card__body {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.kpi-card__value {
  font-family: var(--font-display);
  font-size: 1.9rem;
  font-weight: 700;
  line-height: 1;
}

.kpi-card__label {
  font-size: 0.82rem;
  color: var(--color-text-muted);
}

@media (max-width: 900px) {
  .kpis {
    grid-template-columns: repeat(2, 1fr);
    padding: 16px;
  }
}

@media (max-width: 480px) {
  .kpi-card__value {
    font-size: 1.6rem;
  }
}
</style>
