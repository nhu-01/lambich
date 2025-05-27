<template>
  <section class="relative h-96 md:h-[500px] flex items-center justify-center">
    <div class="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-90"></div>
    <div class="absolute inset-0 bg-black opacity-20"></div>
    <div class="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
      <h1 class="text-4xl md:text-6xl font-bold mb-6 hero-content">
        {{ $t('hero.headline') }}
      </h1>
      <p class="text-xl md:text-2xl mb-8 hero-content opacity-90">
        {{ $t('hero.subheadline') }}
      </p>
      <UButton
        size="xl"
        to="/about"
        class="hero-content"
      >
        {{ $t('hero.cta') }}
      </UButton>
    </div>
  </section>
</template>

<style scoped>
.hero-content {
  animation: fadeIn 1s ease-out;
}
</style>
