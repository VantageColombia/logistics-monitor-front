<script setup>
import { computed } from "vue";
import { ESTADOS, NIVELES_ALARMA } from "../constants/status.js";

const props = defineProps({
  services: {
    type: Array,
    required: true,
  },
});

const estado = defineModel("estado", { default: "" });
const cliente = defineModel("cliente", { default: "" });
const nivelAlarma = defineModel("nivelAlarma", { default: "" });
const search = defineModel("search", { default: "" });

/** Lista de clientes únicos, ordenada alfabéticamente, para el filtro. */
const clientes = computed(() => {
  const unicos = new Set(props.services.map((s) => s.cliente));
  return [...unicos].sort((a, b) => a.localeCompare(b));
});

const hayFiltrosActivos = computed(
  () => estado.value || cliente.value || nivelAlarma.value || search.value
);

function limpiarFiltros() {
  estado.value = "";
  cliente.value = "";
  nivelAlarma.value = "";
  search.value = "";
}
</script>

<template>
  <section class="filters" aria-label="Filtros y búsqueda">
    <div class="filters__group">
      <label class="filters__field">
        <span class="filters__label">Estado</span>
        <select v-model="estado">
          <option value="">Todos</option>
          <option v-for="e in ESTADOS" :key="e" :value="e">{{ e }}</option>
        </select>
      </label>

      <label class="filters__field">
        <span class="filters__label">Cliente</span>
        <select v-model="cliente">
          <option value="">Todos</option>
          <option v-for="c in clientes" :key="c" :value="c">{{ c }}</option>
        </select>
      </label>

      <label class="filters__field">
        <span class="filters__label">Nivel de alarma</span>
        <select v-model="nivelAlarma">
          <option value="">Todos</option>
          <option v-for="n in NIVELES_ALARMA" :key="n" :value="n">{{ n }}</option>
        </select>
      </label>
    </div>

    <div class="filters__search-row">
      <label class="filters__field filters__field--search">
        <span class="filters__label">Búsqueda general</span>
        <input
          v-model="search"
          type="search"
          placeholder="Placa, conductor, origen o destino..."
        />
      </label>

      <button
        type="button"
        class="filters__clear"
        :disabled="!hayFiltrosActivos"
        @click="limpiarFiltros"
      >
        Limpiar filtros
      </button>
    </div>
  </section>
</template>

<style scoped>
.filters {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 18px 24px;
  margin: 16px 24px 0;
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
}

.filters__group {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}

.filters__search-row {
  display: flex;
  gap: 12px;
  align-items: flex-end;
}

.filters__field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.filters__field--search {
  flex: 1;
}

.filters__label {
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--color-text-muted);
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

select,
input[type="search"] {
  padding: 9px 12px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--color-border);
  background-color: var(--color-surface-alt);
  color: var(--color-text);
}

select:focus,
input[type="search"]:focus {
  border-color: var(--color-accent);
}

.filters__clear {
  padding: 9px 16px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--color-border);
  background-color: transparent;
  color: var(--color-text-muted);
  font-weight: 500;
  white-space: nowrap;
  transition: border-color 0.2s ease, color 0.2s ease;
}

.filters__clear:not(:disabled):hover {
  border-color: var(--color-danger);
  color: var(--color-danger);
}

.filters__clear:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

@media (max-width: 900px) {
  .filters {
    margin: 16px 16px 0;
  }

  .filters__group {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 560px) {
  .filters__group {
    grid-template-columns: 1fr;
  }

  .filters__search-row {
    flex-direction: column;
    align-items: stretch;
  }
}
</style>
