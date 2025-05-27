<template>
  <header class="bg-white shadow-md sticky top-0 z-50">
    <div class="container mx-auto px-4">
      <div class="flex justify-between items-center h-20">
        <!-- Logo -->
        <AppLogo />

        <!-- Desktop Menu -->
        <MenuItems
          v-if="viewport.isGreaterOrEquals('desktop')"
          class="flex items-center gap-8 text-gray-700"
        />

        <!-- Mobile Menu -->
        <template v-else>
          <BtnDonate class="ml-auto mr-4" />
          <USlideover
            v-model:open="isMobileMenuOpen"
            close-icon="i-heroicons-x-mark"
            side="right"
            title="Menu"
          >
            <UButton
              variant="ghost"
              icon="i-heroicons-bars-3"
            />

            <template #body>
              <MenuItems class="flex flex-col gap-6 text-gray-700"></MenuItems>
            </template>
          </USlideover>
        </template>
      </div>
    </div>
  </header>
</template>

<script setup>
const viewport = useViewport();
const isMobileMenuOpen = ref(false);
</script>
