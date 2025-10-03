<template>
  <div
    class="ui-card"
    :class="{
      'ui-card--active': active,
      'ui-card--hover': hover
    }"
    @mouseenter="$emit('mouseenter')"
    @mouseleave="$emit('mouseleave')"
  >
    <div class="ui-card__header">
      <div class="ui-card__title-section">
        <h3 class="ui-card__title">{{ title }}</h3>
        <div class="ui-card__subtitle" v-if="subtitle">{{ subtitle }}</div>
      </div>
      <div class="ui-card__rating" v-if="rating">
        <span class="ui-card__rating-star">★</span>
        <span class="ui-card__rating-value">{{ rating }}</span>
      </div>
    </div>

    <div class="ui-card__content">
      <p class="ui-card__description" v-if="description">{{ description }}</p>
    </div>

    <div class="ui-card__footer">
      <button class="ui-card__button">
        Подробнее
      </button>
    </div>
  </div>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    required: true
  },
  subtitle: {
    type: String,
    default: ''
  },
  rating: {
    type: [Number, String],
    default: null
  },
  description: {
    type: String,
    default: ''
  },
  active: {
    type: Boolean,
    default: false
  },
  hover: {
    type: Boolean,
    default: false
  }
})

defineEmits(['mouseenter', 'mouseleave'])
</script>

<style scoped>
.ui-card {
  background: #ffffff;
  border: 1px solid #e5e5e5;
  border-radius: 12px;
  padding: 20px;
  transition: all 0.3s ease;
  cursor: pointer;
  max-width: 320px;
  font-family: 'Inter', sans-serif;
}

.ui-card--active {
  border-color: #3b82f6;
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.15);
}

.ui-card--hover {
  border-color: #d1d5db;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
  transform: translateY(-2px);
}

.ui-card__header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 16px;
}

.ui-card__title-section {
  flex: 1;
}

.ui-card__title {
  font-size: 18px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 4px 0;
  line-height: 1.3;
}

.ui-card__subtitle {
  font-size: 14px;
  color: #6b7280;
  margin: 0;
  line-height: 1.4;
}

.ui-card__rating {
  display: flex;
  align-items: center;
  gap: 4px;
  background: #f3f4f6;
  padding: 4px 8px;
  border-radius: 6px;
  font-size: 14px;
}

.ui-card__rating-star {
  color: #f59e0b;
}

.ui-card__rating-value {
  font-weight: 500;
  color: #1f2937;
}

.ui-card__content {
  margin-bottom: 20px;
}

.ui-card__description {
  font-size: 14px;
  color: #4b5563;
  line-height: 1.5;
  margin: 0;
}

.ui-card__footer {
  display: flex;
  justify-content: flex-end;
}

.ui-card__button {
  background: transparent;
  border: 1px solid #d1d5db;
  color: #374151;
  padding: 8px 16px;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  font-family: inherit;
}

.ui-card__button:hover {
  background: #f9fafb;
  border-color: #9ca3af;
}

.ui-card--active .ui-card__button {
  background: #3b82f6;
  border-color: #3b82f6;
  color: white;
}

.ui-card--active .ui-card__button:hover {
  background: #2563eb;
  border-color: #2563eb;
}
</style>
