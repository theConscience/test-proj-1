<template>
  <div class="about">
    <h1>This is Ui Kit page</h1>
  </div>

  <div class="container">
    <h2>Unit</h2>
    <h3>Font Inter →</h3>

    <div class="cards-section">
      <h4>Default</h4>
      <UiCard
        title="Card"
        :active="false"
        :hover="false"
      />
    </div>

    <div class="cards-section">
      <h4>AlphaWave</h4>
      <UiCard
        title="AlphaWave"
        subtitle="Техника · Москва"
        rating="4.2"
        :active="true"
        :hover="false"
        @mouseenter="handleMouseEnter('active')"
        @mouseleave="handleMouseLeave('active')"
      />
    </div>

    <div class="cards-section">
      <h4>Подробнее</h4>
      <div class="hover-states">
        <div>
          <h5>Нover</h5>
          <UiCard
            title="AlphaWave"
            subtitle="Техника · Москва"
            rating="4.2"
            :active="false"
            :hover="true"
          />
        </div>
        <div>
          <h5>Default</h5>
          <UiCard
            title="AlphaWave"
            subtitle="Техника · Москва"
            rating="4.2"
            :active="false"
            :hover="false"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import {ref} from 'vue'
import UiCard from '@/components/UiCard.vue';


</script>

<style>
@media (min-width: 1024px) {
  .about {
    min-height: 100vh;
    display: flex;
    align-items: center;
  }
}
.container {
  padding: 20px;
  font-family: 'Inter', sans-serif;
  max-width: 1200px;
  margin: 0 auto;
}

.cards-section {
  margin-bottom: 40px;
}

.cards-section h4 {
  color: #374151;
  margin-bottom: 16px;
  font-size: 16px;
  font-weight: 600;
}

.hover-states {
  display: flex;
  gap: 20px;
}

.hover-states > div {
  flex: 1;
}

.hover-states h5 {
  color: #6b7280;
  margin-bottom: 12px;
  font-size: 14px;
  font-weight: 500;
}
</style>
