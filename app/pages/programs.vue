<template>
  <div>
    <!-- Programs Content -->
    <ProgramsSection />

    <!-- Detailed Programs -->
    <section class="py-20">
      <div class="container mx-auto px-4">
        <div class="space-y-16">
          <div
            v-for="program in detailedPrograms"
            :key="program.id"
            class="grid md:grid-cols-2 gap-8 items-center"
          >
            <div :class="program.id % 2 === 0 ? 'md:order-2' : ''">
              <img
                :src="program.image"
                :alt="program.title"
                class="rounded-lg shadow-lg w-full h-64 object-cover"
              />
            </div>
            <div :class="program.id % 2 === 0 ? 'md:order-1' : ''">
              <h3 class="text-3xl font-bold mb-4">{{ program.title }}</h3>
              <p class="mb-6 leading-relaxed">{{ program.description }}</p>
              <ul class="space-y-2">
                <li
                  v-for="feature in program.features"
                  :key="feature"
                  class="flex items-start gap-2"
                >
                  <UIcon
                    name="i-heroicons-check-circle"
                    class="text-green-600 text-xl mt-0.5"
                  />
                  <span>{{ feature }}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
useHead({
  title: 'Our Programs',
});

const detailedPrograms = [
  {
    id: 1,
    title: 'Educational Excellence Program',
    image: 'https://images.unsplash.com/photo-1497486751825-1233686d5d80?w=600&h=400&fit=crop',
    description:
      'Our education program ensures every child receives quality learning opportunities from basic literacy to higher education. We provide personalized tutoring, modern learning resources, and scholarship opportunities.',
    features: [
      'Individual tutoring and mentoring',
      'Modern computer lab and library access',
      'University scholarship program',
      'English language learning',
      'Career guidance and counseling',
    ],
  },
  {
    id: 2,
    title: 'Health & Wellness Program',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=600&h=400&fit=crop',
    description:
      'Comprehensive healthcare coverage including preventive care, treatment, mental health support, and health education to ensure our children grow up healthy and strong.',
    features: [
      'Regular health check-ups and vaccinations',
      'On-site medical clinic',
      'Mental health counseling services',
      'Nutrition and wellness education',
      'Emergency medical care coverage',
    ],
  },
  {
    id: 3,
    title: 'Life Skills Development',
    image: 'https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?w=600&h=400&fit=crop',
    description:
      'Preparing our children for independent living through practical life skills training, financial literacy, and social development programs.',
    features: [
      'Cooking and household management',
      'Financial planning and budgeting',
      'Communication and social skills',
      'Job interview preparation',
      'Independent living transition support',
    ],
  },
  {
    id: 4,
    title: 'Vocational Training',
    image: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=600&h=400&fit=crop',
    description:
      'Professional training programs in various fields to help our older children develop marketable skills and secure meaningful employment.',
    features: [
      'Technology and computer skills',
      'Hospitality and tourism training',
      'Healthcare assistant certification',
      'Traditional crafts and arts',
      'Job placement assistance',
    ],
  },
];
</script>
