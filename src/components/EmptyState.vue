<script setup>
defineProps({
  icon: {
    type: String,
    default: "📭",
  },
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    default: "",
  },
});
</script>

<template>
  <div class="empty-state">
    <span class="empty-state__icon" aria-hidden="true">{{ icon }}</span>
    <h3 class="empty-state__title">{{ title }}</h3>
    <p v-if="description" class="empty-state__description">{{ description }}</p>
    <slot />
  </div>
</template>

<style scoped>
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 8px;
  padding: 56px 24px;
  color: var(--color-text-muted);
}

.empty-state__icon {
  font-size: 2.2rem;
}

.empty-state__title {
  font-size: 1rem;
  color: var(--color-text);
}

.empty-state__description {
  font-size: 0.88rem;
  max-width: 360px;
}
</style>
