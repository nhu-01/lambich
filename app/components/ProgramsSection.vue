<template>
  <section
    id="programs"
    class="py-20"
  >
    <div class="container mx-auto px-4">
      <div class="text-center mb-16">
        <h2 class="text-4xl font-bold mb-6">
          {{ $t('programsSection.headline') }}
        </h2>
        <p class="text-lg max-w-2xl mx-auto">
          {{ $t('programsSection.subtitle') }}
        </p>
      </div>

      <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        <UCard class="text-center h-full hover:shadow-lg transition-shadow">
          <div class="mb-6">
            <div class="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
              <UIcon
                name="i-heroicons-academic-cap"
                class="text-3xl text-blue-600"
              />
            </div>
          </div>
          <h3 class="text-xl font-bold mb-4">{{ $t('programsSection.education.title') }}</h3>
          <p>{{ $t('programsSection.education.description') }}</p>
        </UCard>

        <UCard class="text-center h-full hover:shadow-lg transition-shadow">
          <div class="mb-6">
            <div class="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
              <UIcon
                name="i-heroicons-heart"
                class="text-3xl text-green-600"
              />
            </div>
          </div>
          <h3 class="text-xl font-bold mb-4">{{ $t('programsSection.health.title') }}</h3>
          <p>{{ $t('programsSection.health.description') }}</p>
        </UCard>

        <UCard class="text-center h-full hover:shadow-lg transition-shadow">
          <div class="mb-6">
            <div class="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto">
              <UIcon
                name="i-heroicons-light-bulb"
                class="text-3xl text-yellow-600"
              />
            </div>
          </div>
          <h3 class="text-xl font-bold mb-4">{{ $t('programsSection.life.title') }}</h3>
          <p>{{ $t('programsSection.life.description') }}</p>
        </UCard>

        <UCard class="text-center h-full hover:shadow-lg transition-shadow">
          <div class="mb-6">
            <div class="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto">
              <UIcon
                name="i-heroicons-wrench-screwdriver"
                class="text-3xl text-purple-600"
              />
            </div>
          </div>
          <h3 class="text-xl font-bold mb-4">{{ $t('programsSection.vocational.title') }}</h3>
          <p>{{ $t('programsSection.vocational.description') }}</p>
        </UCard>
      </div>
    </div>
  </section>
</template>
