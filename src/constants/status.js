/**
 * Configuración visual centralizada para los "estados" de un servicio
 * y los "niveles de alarma". Mantener esto en un solo lugar evita
 * repetir colores/etiquetas en cada componente.
 */

export const ESTADOS = ["Activo", "En alarma", "Pendiente", "Finalizado"];

export const NIVELES_ALARMA = ["Normal", "Media", "Alta"];

export const ESTADO_STYLES = {
  Activo: { color: "var(--color-accent)", soft: "var(--color-accent-soft)" },
  "En alarma": { color: "var(--color-danger)", soft: "var(--color-danger-soft)" },
  Pendiente: { color: "var(--color-warning)", soft: "var(--color-warning-soft)" },
  Finalizado: { color: "var(--color-neutral)", soft: "var(--color-neutral-soft)" },
};

export const ALARMA_STYLES = {
  Normal: { color: "var(--color-accent)", soft: "var(--color-accent-soft)" },
  Media: { color: "var(--color-warning)", soft: "var(--color-warning-soft)" },
  Alta: { color: "var(--color-danger)", soft: "var(--color-danger-soft)" },
};
