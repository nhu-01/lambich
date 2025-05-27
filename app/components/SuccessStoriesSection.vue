<template>
  <section class="py-20">
    <div class="container mx-auto px-4">
      <div class="text-center mb-16">
        <h2 class="text-4xl font-bold mb-6">
          {{ $t('storiesSection.headline') }}
        </h2>
        <p class="text-lg max-w-2xl mx-auto">
          {{ $t('storiesSection.subtitle') }}
        </p>
      </div>

      <div class="grid lg:grid-cols-3 gap-8">
        <UCard
          v-for="story in stories"
          :key="story.id"
          class="text-center"
        >
          <div class="mb-6">
            <img
              :src="story.image"
              :alt="story.name"
              class="w-24 h-24 object-cover rounded-full mx-auto mb-4"
            />
            <h3 class="text-xl font-bold">{{ story.name }}</h3>
          </div>
          <p class="italic mb-4">"{{ story.quote }}"</p>
          <p class="text-sm text-primary-600 font-medium">{{ story.outcome }}</p>
        </UCard>
      </div>
    </div>
  </section>
</template>

<script setup>
const stories = [
  {
    id: 1,
    name: 'Xuân Long',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face',
    quote: 'Lambert Home gave me not just a home, but a family and the education that changed my life.',
    outcome: 'Software Engineer',
  },
  {
    id: 2,
    name: 'Ánh Hằng',
    image: 'https://images.unsplash.com/photo-1494790108755-2616b612b1c4?w=200&h=200&fit=crop&crop=face',
    quote:
      "I will help Mother Hiện with the charitable work of caring for and providing medical examinations for the poor and disabled. Mother has shown me how important human kindness is. I will not let down Mother's kindness.",
    outcome: 'Traditional Medicine Doctor',
  },
  {
    id: 3,
    name: 'Thị Thường',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face',
    quote: 'This place taught me the importance of giving back. Now I help other children just like me.',
    outcome: 'Teacher',
  },
];
</script>
