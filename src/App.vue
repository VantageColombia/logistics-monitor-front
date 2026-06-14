<script setup>
import { ref, computed, onMounted } from "vue";
import AppHeader from "./components/AppHeader.vue";
import DashboardCards from "./components/DashboardCards.vue";
import FiltersBar from "./components/FiltersBar.vue";
import ServiceList from "./components/ServiceList.vue";
import ServiceDetail from "./components/ServiceDetail.vue";
import { fetchServices, fetchServiceById } from "./services/api.js";

/* ---------------------------------------------------------------------
 * Tema (modo oscuro / claro)
 * ------------------------------------------------------------------- */
const theme = ref(localStorage.getItem("logistics-theme") || "dark");

function applyTheme() {
  document.documentElement.setAttribute("data-theme", theme.value);
  localStorage.setItem("logistics-theme", theme.value);
}

function toggleTheme() {
  theme.value = theme.value === "dark" ? "light" : "dark";
  applyTheme();
}

/* ---------------------------------------------------------------------
 * Carga de servicios desde la API
 * ------------------------------------------------------------------- */
const services = ref([]);
const loading = ref(true);
const error = ref("");
const lastUpdated = ref("");

async function cargarServicios() {
  loading.value = true;
  error.value = "";
  try {
    services.value = await fetchServices();
    lastUpdated.value = new Date().toLocaleTimeString("es-CO", {
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch (err) {
    error.value =
      "No fue posible conectar con la API. Verifica que el backend esté corriendo.";
    console.error(err);
  } finally {
    loading.value = false;
  }
}

/* ---------------------------------------------------------------------
 * Filtros y búsqueda (se aplican sobre los datos ya cargados)
 * ------------------------------------------------------------------- */
const filtroEstado = ref("");
const filtroCliente = ref("");
const filtroNivelAlarma = ref("");
const busqueda = ref("");

const hayFiltrosActivos = computed(
  () =>
    !!filtroEstado.value ||
    !!filtroCliente.value ||
    !!filtroNivelAlarma.value ||
    !!busqueda.value
);

const filteredServices = computed(() => {
  const term = busqueda.value.trim().toLowerCase();

  return services.value.filter((s) => {
    if (filtroEstado.value && s.estado !== filtroEstado.value) return false;
    if (filtroCliente.value && s.cliente !== filtroCliente.value) return false;
    if (filtroNivelAlarma.value && s.nivelAlarma !== filtroNivelAlarma.value)
      return false;

    if (term) {
      const coincide =
        s.placa.toLowerCase().includes(term) ||
        s.conductor.toLowerCase().includes(term) ||
        s.origen.toLowerCase().includes(term) ||
        s.destino.toLowerCase().includes(term);
      if (!coincide) return false;
    }

    return true;
  });
});

/* ---------------------------------------------------------------------
 * Detalle de servicio seleccionado
 * ------------------------------------------------------------------- */
const selectedService = ref(null);
const detailLoading = ref(false);
const detailError = ref("");

async function seleccionarServicio(id) {
  selectedService.value = null;
  detailError.value = "";
  detailLoading.value = true;

  try {
    selectedService.value = await fetchServiceById(id);
  } catch (err) {
    detailError.value = "No fue posible cargar el detalle de este servicio.";
    console.error(err);
  } finally {
    detailLoading.value = false;
  }
}

function cerrarDetalle() {
  selectedService.value = null;
  detailError.value = "";
}

/* ---------------------------------------------------------------------
 * Ciclo de vida
 * ------------------------------------------------------------------- */
onMounted(() => {
  applyTheme();
  cargarServicios();
});
</script>

<template>
  <div class="app">
    <AppHeader :theme="theme" :last-updated="lastUpdated" @toggle-theme="toggleTheme" />

    <main>
      <DashboardCards :services="services" />

      <FiltersBar
        :services="services"
        v-model:estado="filtroEstado"
        v-model:cliente="filtroCliente"
        v-model:nivel-alarma="filtroNivelAlarma"
        v-model:search="busqueda"
      />

      <ServiceList
        :services="filteredServices"
        :loading="loading"
        :error="error"
        :hay-filtros-activos="hayFiltrosActivos"
        @select="seleccionarServicio"
        @retry="cargarServicios"
      />
    </main>

    <ServiceDetail
      v-if="selectedService || detailLoading || detailError"
      :servicio="selectedService"
      :loading="detailLoading"
      :error="detailError"
      @close="cerrarDetalle"
    />
  </div>
</template>

<style scoped>
.app {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

main {
  flex: 1;
  max-width: 1280px;
  width: 100%;
  margin: 0 auto;
  padding-bottom: 40px;
}
</style>
