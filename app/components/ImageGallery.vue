<template>
  <section class="py-20">
    <div class="container mx-auto px-4">
      <div class="text-center mb-16">
        <h2 class="text-4xl font-bold mb-6">{{ $t('gallery') }}</h2>
        <p class="text-lg">{{ $t('gallerySection.subtitle') }}</p>
      </div>

      <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        <div
          v-for="(image, index) in displayedImages"
          :key="index"
          class="aspect-square overflow-hidden rounded-lg cursor-pointer hover:opacity-90 transition-opacity"
          @click="openModal(index)"
        >
          <NuxtImg
            :src="image.src"
            :alt="image.alt"
            class="w-full h-full object-cover"
          />
        </div>
      </div>
    </div>

    <UModal
      v-model:open="isOpen"
      :close="{
        color: 'primary',
        variant: 'outline',
        class: 'rounded-full',
      }"
      :ui="{ content: 'md:max-w-xl lg:max-w-4xl' }"
    >
      <template #body>
        <UCarousel
          ref="carousel"
          v-slot="{ item }"
          arrows
          autoHeight
          :items="galleryImages"
          :prev="{ onClick: onClickPrev }"
          :next="{ onClick: onClickNext }"
          :startIndex="currentIndex"
          class="w-full max-w-xs md:max-w-lg lg:max-w-3xl mx-auto"
          @select="select"
        >
          <NuxtImg
            :src="item.src"
            :alt="item.alt"
            class="rounded-lg"
          />
        </UCarousel>

        <div class="flex gap-1 justify-between pt-4 max-w-xs mx-auto">
          <div
            v-for="(item, index) in galleryImages"
            :key="index"
            class="size-11 opacity-25 hover:opacity-100 transition-opacity"
            :class="{ 'opacity-100': currentIndex === index }"
            @click="select(index)"
          >
            <NuxtImg
              :src="item.src"
              :alt="item.alt"
              width="44"
              height="44"
              class="rounded-lg"
            />
          </div>
        </div>
      </template>
    </UModal>
  </section>
</template>

<script setup>
const isOpen = ref(false);
const currentIndex = ref(0);

const galleryImages = [
  {
    src: '/v1749543353/1.webp',
    alt: 'Children playing in the courtyard',
  },
  {
    src: '/v1749543353/2.webp',
    alt: 'Children playing in the courtyard',
  },
  {
    src: '/v1749543353/3.webp',
    alt: 'A boy playing with his Christmas gift',
  },
  {
    src: '/v1749543353/5.webp',
    alt: 'Fun meal time',
  },
  {
    src: '/v1749543353/6.webp',
    alt: 'Sleep time',
  },
  {
    src: '/v1749543353/7.webp',
    alt: 'Thinking if she should save the drink for later',
  },
  {
    src: '/v1749543353/8.webp',
    alt: 'A joyful toddler enjoys her new large, plush blue shark toy and smiles with an open mouth at the camera.',
  },
  {
    src: '/v1749782506/10.webp',
    alt: 'A girl playing with a rubber band',
  },
  {
    src: '/v1749782949/11.webp',
    alt: 'Study time in the library',
  },
  {
    src: '/v1749624676/12.webp',
    alt: '',
  },
  {
    src: '/v1749624676/13.webp',
    alt: '',
  },
  {
    src: '/v1749624676/14.webp',
    alt: '',
  },
  {
    src: '/v1749624676/15.webp',
    alt: '',
  },
  {
    src: '/v1749624677/16.webp',
    alt: '',
  },
  {
    src: '/v1749624677/17.webp',
    alt: '',
  },
  {
    src: '/v1749624679/18.webp',
    alt: '',
  },
];

const displayedImages = computed(() => {
  const route = useRoute();
  console.log(route.name);
  if (route.name.includes('gallery')) {
    return galleryImages;
  }
  return galleryImages.slice(0, 8);
});

const carousel = useTemplateRef('carousel');

const openModal = (index) => {
  isOpen.value = true;
  select(index);
};

const onClickNext = () => {
  if (currentIndex.value < galleryImages.length - 1) {
    currentIndex.value++;
  }
};

const onClickPrev = () => {
  if (currentIndex.value > 0) {
    currentIndex.value--;
  }
};

const select = (index) => {
  currentIndex.value = index;
  carousel.value?.emblaApi?.scrollTo(index);
};
</script>
