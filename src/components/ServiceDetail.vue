<script setup>
import { onMounted, onUnmounted } from "vue";
import StatusBadge from "./StatusBadge.vue";
import AlarmBadge from "./AlarmBadge.vue";
import RouteDisplay from "./RouteDisplay.vue";

const props = defineProps({
  servicio: {
    type: Object,
    default: null,
  },
  loading: {
    type: Boolean,
    default: false,
  },
  error: {
    type: String,
    default: "",
  },
});

const emit = defineEmits(["close"]);

function formatearFecha(fecha) {
  const [anio, mes, dia] = fecha.split("-");
  return `${dia}/${mes}/${anio}`;
}

function onKeydown(event) {
  if (event.key === "Escape") {
    emit("close");
  }
}

onMounted(() => document.addEventListener("keydown", onKeydown));
onUnmounted(() => document.removeEventListener("keydown", onKeydown));
</script>

<template>
  <div class="overlay" @click.self="emit('close')">
    <aside class="panel" role="dialog" aria-modal="true" aria-label="Detalle del servicio">
      <header class="panel__header">
        <h2>Detalle del servicio</h2>
        <button class="panel__close" type="button" aria-label="Cerrar" @click="emit('close')">
          ✕
        </button>
      </header>

      <div v-if="loading" class="panel__state">Cargando detalle...</div>
      <div v-else-if="error" class="panel__state panel__state--error">{{ error }}</div>

      <div v-else-if="servicio" class="panel__body">
        <div class="panel__top">
          <p class="panel__client">{{ servicio.cliente }}</p>
          <StatusBadge :estado="servicio.estado" />
        </div>

        <RouteDisplay
          class="panel__route"
          :origen="servicio.origen"
          :destino="servicio.destino"
          size="lg"
        />

        <dl class="panel__grid">
          <div class="panel__item">
            <dt>Placa</dt>
            <dd class="mono">{{ servicio.placa }}</dd>
          </div>
          <div class="panel__item">
            <dt>Conductor</dt>
            <dd>{{ servicio.conductor }}</dd>
          </div>
          <div class="panel__item">
            <dt>Fecha de inicio</dt>
            <dd class="mono">{{ formatearFecha(servicio.fechaInicio) }}</dd>
          </div>
          <div class="panel__item">
            <dt>Nivel de alarma</dt>
            <dd><AlarmBadge :nivel="servicio.nivelAlarma" /></dd>
          </div>
        </dl>

        <div class="panel__observations">
          <dt>Observaciones</dt>
          <p>{{ servicio.observacion }}</p>
        </div>
      </div>
    </aside>
  </div>
</template>

<style scoped>
.overlay {
  position: fixed;
  inset: 0;
  background-color: rgba(5, 9, 18, 0.55);
  display: flex;
  justify-content: flex-end;
  z-index: 50;
  animation: fade-in 0.2s ease;
}

.panel {
  width: min(420px, 100%);
  height: 100%;
  background-color: var(--color-surface);
  border-left: 1px solid var(--color-border);
  box-shadow: var(--shadow-panel);
  display: flex;
  flex-direction: column;
  animation: slide-in 0.25s ease;
  overflow-y: auto;
}

.panel__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 24px;
  border-bottom: 1px solid var(--color-border);
  position: sticky;
  top: 0;
  background-color: var(--color-surface);
}

.panel__header h2 {
  font-size: 1.1rem;
}

.panel__close {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: 1px solid var(--color-border);
  background-color: var(--color-surface-alt);
  color: var(--color-text);
  font-size: 0.95rem;
  display: flex;
  align-items: center;
  justify-content: center;
}

.panel__close:hover {
  border-color: var(--color-danger);
  color: var(--color-danger);
}

.panel__state {
  padding: 40px 24px;
  color: var(--color-text-muted);
  text-align: center;
}

.panel__state--error {
  color: var(--color-danger);
}

.panel__body {
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 22px;
}

.panel__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.panel__client {
  font-family: var(--font-display);
  font-size: 1.3rem;
  font-weight: 700;
}

.panel__route {
  padding: 16px;
  background-color: var(--color-surface-alt);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
}

.panel__grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  margin: 0;
}

.panel__item dt {
  font-size: 0.72rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--color-text-muted);
  margin-bottom: 6px;
}

.panel__item dd {
  margin: 0;
  font-size: 0.95rem;
}

.panel__observations dt {
  font-size: 0.72rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--color-text-muted);
  margin-bottom: 8px;
}

.panel__observations p {
  font-size: 0.92rem;
  line-height: 1.55;
  color: var(--color-text);
  background-color: var(--color-surface-alt);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: 14px 16px;
}

@keyframes fade-in {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes slide-in {
  from {
    transform: translateX(100%);
  }
  to {
    transform: translateX(0);
  }
}

@media (max-width: 640px) {
  .overlay {
    align-items: flex-end;
  }

  .panel {
    width: 100%;
    height: auto;
    max-height: 88vh;
    border-left: none;
    border-top: 1px solid var(--color-border);
    border-radius: var(--radius-lg) var(--radius-lg) 0 0;
    animation: slide-up 0.25s ease;
  }

  .panel__grid {
    grid-template-columns: 1fr 1fr;
  }

  @keyframes slide-up {
    from {
      transform: translateY(100%);
    }
    to {
      transform: translateY(0);
    }
  }
}
</style>
