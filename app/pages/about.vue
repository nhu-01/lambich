<template>
  <div>
    <!-- Main Content -->
    <AboutSection />

    <!-- Team Section -->
    <section class="py-20">
      <div class="container mx-auto px-4">
        <h2 class="text-4xl font-bold text-center mb-16">{{ $t('team') }}</h2>
        <div class="grid md:grid-cols-3 gap-8">
          <UCard
            v-for="member in teamMembers"
            :key="member.id"
            class="text-center"
          >
            <img
              :src="member.photo"
              :alt="member.name"
              class="w-32 h-32 object-cover rounded-full mx-auto mb-4"
            />
            <h3 class="text-xl font-bold mb-2">{{ member.name }}</h3>
            <p class="text-primary-600 font-medium mb-3">{{ member.position }}</p>
          </UCard>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
useHead({
  title: 'About Us',
});

const teamMembers = [
  {
    id: 1,
    name: 'Sr. Ane Nguyễn Thị Thành',
    position: 'Executive Director',
    photo: '',
  },
  {
    id: 2,
    name: 'Mr. Lê Đức Dục',
    position: 'Coordinator',
    photo: '',
  },
  {
    id: 3,
    name: 'Anna Hoang',
    position: 'Web Developer',
    photo: '',
  },
];
</script>
