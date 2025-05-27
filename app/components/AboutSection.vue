<template>
  <section class="py-20">
    <div class="container mx-auto px-4">
      <div class="text-center mb-16">
        <h2 class="text-4xl font-bold mb-6">
          {{ $t('aboutSection.headline') }}
        </h2>
        <p class="text-lg max-w-3xl mx-auto leading-relaxed">
          {{ $t('aboutSection.content') }}
        </p>
      </div>

      <!-- Stats Section -->
      <div class="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
        <div class="text-center">
          <div class="text-4xl font-bold text-primary-600 mb-2">45+</div>
          <div>{{ $t('aboutSection.stats.children') }}</div>
        </div>
        <div class="text-center">
          <div class="text-4xl font-bold text-primary-600 mb-2">{{ yearsActive }}</div>
          <div>{{ $t('aboutSection.stats.years') }}</div>
        </div>
        <div class="text-center">
          <div class="text-4xl font-bold text-primary-600 mb-2">3</div>
          <div>{{ $t('aboutSection.stats.graduates') }}</div>
        </div>
        <div class="text-center">
          <div class="text-4xl font-bold text-primary-600 mb-2">7</div>
          <div>{{ $t('aboutSection.stats.volunteers') }}</div>
        </div>
      </div>

      <!-- Mission & Vision -->
      <div class="grid md:grid-cols-2 gap-8">
        <UCard class="h-full">
          <h3 class="text-2xl font-bold mb-4 text-primary-600">{{ $t('mission') }}</h3>
          <p class="leading-relaxed">{{ $t('aboutSection.mission') }}</p>
        </UCard>
        <UCard class="h-full">
          <h3 class="text-2xl font-bold mb-4 text-primary-600">{{ $t('vision') }}</h3>
          <p class="leading-relaxed">{{ $t('aboutSection.vision') }}</p>
        </UCard>
      </div>
    </div>
  </section>
</template>

<script setup>
const yearFounded = 2008;
const currentYear = new Date().getFullYear();
const yearsActive = currentYear - yearFounded;
</script>
