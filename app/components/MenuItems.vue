<template>
  <div>
    <NuxtLink
      v-for="(item, index) in menuItems"
      :key="`menu-${index}`"
      :to="localePath(item.to)"
      :class="[
        'hover:text-primary-600 transition-colors font-medium',
        { 'text-lg': !isFooter && viewport.isGreaterOrEquals('desktop') },
      ]"
    >
      {{ item.text }}
    </NuxtLink>

    <BtnDonate v-if="!isFooter && viewport.isGreaterOrEquals('desktop')" />

    <LanguageSwitcher :class="{ 'pt-4 border-t': !isFooter && !viewport.isGreaterOrEquals('desktop') }" />
  </div>
</template>

<script setup>
const localePath = useLocalePath();
const viewport = useViewport();

const menuItems = computed(() => [
  { text: useNuxtApp().$i18n.t('about'), to: '/about' },
  { text: useNuxtApp().$i18n.t('programs'), to: '/programs' },
  { text: useNuxtApp().$i18n.t('stories'), to: '/stories' },
  { text: useNuxtApp().$i18n.t('gallery'), to: '/gallery' },
  // { text: useNuxtApp().$i18n.t('contact'), to: 'contact' },
]);

const props = defineProps({
  isFooter: {
    type: Boolean,
    default: false,
  },
});
</script>
