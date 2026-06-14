<script setup>
defineProps({
  theme: {
    type: String,
    required: true,
  },
  lastUpdated: {
    type: String,
    default: "",
  },
});

const emit = defineEmits(["toggle-theme"]);
</script>

<template>
  <header class="header">
    <div class="header__brand">
      <span class="header__mark" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="22" height="22">
          <circle cx="6" cy="18" r="2.2" fill="var(--color-accent)" />
          <circle cx="18" cy="6" r="2.2" fill="var(--color-danger)" />
          <line
            x1="6"
            y1="18"
            x2="18"
            y2="6"
            stroke="var(--color-accent)"
            stroke-width="1.6"
            stroke-dasharray="2.5 2.5"
            stroke-linecap="round"
          />
        </svg>
      </span>
      <div>
        <h1 class="header__title">Logistics Monitor</h1>
        <p class="header__subtitle">Panel de seguimiento de servicios logísticos</p>
      </div>
    </div>

    <div class="header__actions">
      <p v-if="lastUpdated" class="header__updated">
        Actualizado <span class="mono">{{ lastUpdated }}</span>
      </p>
      <button
        class="theme-toggle"
        type="button"
        @click="emit('toggle-theme')"
        :aria-label="theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'"
      >
        <span aria-hidden="true">{{ theme === "dark" ? "☀" : "🌙" }}</span>
        {{ theme === "dark" ? "Claro" : "Oscuro" }}
      </button>
    </div>
  </header>
</template>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: 20;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 14px 24px;
  background-color: var(--color-bg);
  border-bottom: 1px solid var(--color-border);
}

.header__brand {
  display: flex;
  align-items: center;
  gap: 12px;
}

.header__mark {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  border-radius: var(--radius-sm);
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  flex-shrink: 0;
}

.header__title {
  font-size: 1.15rem;
  font-weight: 700;
}

.header__subtitle {
  margin-top: 2px;
  font-size: 0.8rem;
  color: var(--color-text-muted);
}

.header__actions {
  display: flex;
  align-items: center;
  gap: 16px;
}

.header__updated {
  font-size: 0.78rem;
  color: var(--color-text-muted);
  white-space: nowrap;
}

.theme-toggle {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 14px;
  border-radius: 999px;
  border: 1px solid var(--color-border);
  background-color: var(--color-surface);
  color: var(--color-text);
  font-weight: 500;
  font-size: 0.82rem;
  transition: border-color 0.2s ease, transform 0.1s ease;
}

.theme-toggle:hover {
  border-color: var(--color-accent);
}

.theme-toggle:active {
  transform: scale(0.97);
}

@media (max-width: 640px) {
  .header {
    padding: 12px 16px;
  }

  .header__subtitle {
    display: none;
  }

  .header__updated {
    display: none;
  }
}
</style>
