<script setup>
import { computed, ref, watch } from "vue";
import StatusBadge from "./StatusBadge.vue";
import AlarmBadge from "./AlarmBadge.vue";
import RouteDisplay from "./RouteDisplay.vue";
import EmptyState from "./EmptyState.vue";

const props = defineProps({
  services: {
    type: Array,
    required: true,
  },
  loading: {
    type: Boolean,
    default: false,
  },
  error: {
    type: String,
    default: "",
  },
  hayFiltrosActivos: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(["select", "retry"]);

const PAGE_SIZE = 8;
const currentPage = ref(1);

// Si cambia el resultado filtrado, regresamos a la primera página
watch(
  () => props.services,
  () => {
    currentPage.value = 1;
  }
);

const totalPages = computed(() =>
  Math.max(1, Math.ceil(props.services.length / PAGE_SIZE))
);

const paginatedServices = computed(() => {
  const start = (currentPage.value - 1) * PAGE_SIZE;
  return props.services.slice(start, start + PAGE_SIZE);
});

function irAPagina(pagina) {
  currentPage.value = Math.min(Math.max(pagina, 1), totalPages.value);
}

function formatearFecha(fecha) {
  const [anio, mes, dia] = fecha.split("-");
  return `${dia}/${mes}/${anio}`;
}
</script>

<template>
  <section class="service-list" aria-label="Listado de servicios">
    <EmptyState
      v-if="loading"
      icon="⏳"
      title="Cargando servicios..."
      description="Estamos consultando la información desde la API."
    />

    <EmptyState
      v-else-if="error"
      icon="⚠️"
      title="No se pudo cargar la información"
      :description="error"
    >
      <button type="button" class="retry-btn" @click="emit('retry')">
        Reintentar
      </button>
    </EmptyState>

    <EmptyState
      v-else-if="services.length === 0"
      icon="🔍"
      title="No se encontraron servicios"
      :description="
        hayFiltrosActivos
          ? 'Ajusta o limpia los filtros para ver más resultados.'
          : 'Aún no hay servicios registrados.'
      "
    />

    <template v-else>
      <table class="service-table">
        <thead>
          <tr>
            <th>Cliente</th>
            <th>Ruta</th>
            <th>Estado</th>
            <th>Fecha inicio</th>
            <th>Placa</th>
            <th>Conductor</th>
            <th>Alarma</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="servicio in paginatedServices"
            :key="servicio.id"
            class="service-row"
            tabindex="0"
            role="button"
            :aria-label="`Ver detalle del servicio de ${servicio.cliente}`"
            @click="emit('select', servicio.id)"
            @keyup.enter="emit('select', servicio.id)"
          >
            <td data-label="Cliente">
              <span class="service-row__client">{{ servicio.cliente }}</span>
            </td>
            <td data-label="Ruta">
              <RouteDisplay :origen="servicio.origen" :destino="servicio.destino" />
            </td>
            <td data-label="Estado">
              <StatusBadge :estado="servicio.estado" />
            </td>
            <td data-label="Fecha inicio">
              <span class="mono">{{ formatearFecha(servicio.fechaInicio) }}</span>
            </td>
            <td data-label="Placa">
              <span class="mono">{{ servicio.placa }}</span>
            </td>
            <td data-label="Conductor">{{ servicio.conductor }}</td>
            <td data-label="Alarma">
              <AlarmBadge :nivel="servicio.nivelAlarma" compact />
            </td>
          </tr>
        </tbody>
      </table>

      <footer v-if="totalPages > 1" class="pagination">
        <p class="pagination__info">
          Página {{ currentPage }} de {{ totalPages }} · {{ services.length }}
          servicios
        </p>
        <div class="pagination__controls">
          <button
            type="button"
            :disabled="currentPage === 1"
            @click="irAPagina(currentPage - 1)"
          >
            ← Anterior
          </button>
          <button
            type="button"
            :disabled="currentPage === totalPages"
            @click="irAPagina(currentPage + 1)"
          >
            Siguiente →
          </button>
        </div>
      </footer>
    </template>
  </section>
</template>

<style scoped>
.service-list {
  margin: 16px 24px 24px;
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  overflow: hidden;
}

.service-table {
  width: 100%;
  border-collapse: collapse;
}

thead th {
  text-align: left;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--color-text-muted);
  padding: 14px 18px;
  border-bottom: 1px solid var(--color-border);
  background-color: var(--color-surface-alt);
}

.service-row td {
  padding: 14px 18px;
  border-bottom: 1px solid var(--color-border);
  font-size: 0.9rem;
  vertical-align: middle;
}

.service-row {
  cursor: pointer;
  transition: background-color 0.15s ease;
}

.service-row:hover,
.service-row:focus-visible {
  background-color: var(--color-surface-alt);
}

.service-row:last-child td {
  border-bottom: none;
}

.service-row__client {
  font-weight: 600;
}

.retry-btn {
  margin-top: 6px;
  padding: 8px 18px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--color-border);
  background-color: var(--color-surface-alt);
  color: var(--color-text);
  font-weight: 500;
}

.retry-btn:hover {
  border-color: var(--color-accent);
}

.pagination {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 14px 18px;
  border-top: 1px solid var(--color-border);
  flex-wrap: wrap;
}

.pagination__info {
  font-size: 0.8rem;
  color: var(--color-text-muted);
}

.pagination__controls {
  display: flex;
  gap: 8px;
}

.pagination__controls button {
  padding: 7px 14px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--color-border);
  background-color: var(--color-surface-alt);
  color: var(--color-text);
  font-size: 0.82rem;
  font-weight: 500;
}

.pagination__controls button:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.pagination__controls button:not(:disabled):hover {
  border-color: var(--color-accent);
}

/* ===== Vista de tarjetas en pantallas pequeñas ===== */
@media (max-width: 760px) {
  .service-list {
    margin: 16px 16px 24px;
  }

  thead {
    display: none;
  }

  .service-table,
  .service-table tbody,
  .service-row,
  .service-row td {
    display: block;
    width: 100%;
  }

  .service-row {
    padding: 14px 16px;
    border-bottom: 1px solid var(--color-border);
  }

  .service-row td {
    border-bottom: none;
    padding: 5px 0;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
  }

  .service-row td::before {
    content: attr(data-label);
    font-size: 0.72rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: var(--color-text-muted);
    flex-shrink: 0;
  }

  .service-row td[data-label="Cliente"] {
    padding-bottom: 8px;
  }

  .service-row td[data-label="Cliente"]::before {
    display: none;
  }

  .service-row__client {
    font-size: 1rem;
  }
}
</style>
