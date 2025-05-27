<template>
  <section
    id="donate"
    class="py-20 bg-gradient-to-r from-primary-600 to-purple-600 text-white"
  >
    <div class="container mx-auto px-4 text-center">
      <h2 class="text-4xl font-bold mb-6">{{ $t('donateSection.headline') }}</h2>
      <p class="text-xl max-w-2xl mx-auto mb-12 opacity-90">
        {{ $t('donateSection.description') }}
      </p>

      <div>
        <UButton
          size="xl"
          class="py-4"
        >
          {{ $t('donate') }}
        </UButton>
      </div>
    </div>
  </section>
</template>
