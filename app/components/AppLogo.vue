<template>
  <NuxtLink
    to="/"
    class="flex items-center"
  >
    <NuxtImg
      src="/v1749788487/lambich.svg"
      alt="Lambert Home Logo"
      width="50"
      height="50"
      class="w-12 h-12 md:w-16 md:h-16 object-cover rounded-full mr-2"
    />
    <span
      v-if="viewport.isGreaterOrEquals('tablet')"
      class="text-xl font-bold text-gray-800 inline"
      >{{ $t('name') }}
    </span>
  </NuxtLink>
</template>

<script setup>
const viewport = useViewport();
</script>
