<template>
  <footer class="bg-gray-800 text-white py-12">
    <div class="container mx-auto px-4">
      <div class="grid md:grid-cols-3 gap-8 mb-8">
        <!-- Logo and Description -->
        <div>
          <AppLogo />
          <p class="text-gray-300 mb-6 leading-relaxed">
            {{ $t('welcome') }}
          </p>
          <BtnDonate />
        </div>

        <!-- Contact Info -->
        <div>
          <h3 class="text-lg font-bold mb-4">{{ $t('footer.address') }}</h3>
          <ContactInfo class="text-gray-300 space-y-2" />
        </div>

        <!-- Quick Links -->
        <div>
          <h3 class="text-lg font-bold mb-4">{{ $t('footer.quickLinks') }}</h3>
          <MenuItems
            :is-footer="true"
            class="flex flex-col gap-2 text-gray-300"
          />
        </div>
      </div>

      <div class="border-t border-gray-700 pt-6 text-center text-gray-400">
        <p>{{ $t('footer.copyright') }}</p>
      </div>
    </div>
  </footer>
</template>
