<template>
  <section
    id="contact"
    class="py-20"
  >
    <div class="container mx-auto px-4">
      <div class="text-center mb-16">
        <h2 class="text-4xl font-bold mb-6 text-gray-800">
          {{ $t('contactSection.headline') }}
        </h2>
        <p class="text-lg text-gray-600 max-w-2xl mx-auto">
          {{ $t('contactSection.description') }}
        </p>
      </div>

      <div class="grid md:grid-cols-2 gap-12">
        <!-- Contact Info -->
        <div>
          <div class="mb-8">
            <h3 class="text-2xl font-bold mb-6">Contact Information</h3>
            <div class="space-y-4">
              <div class="flex items-start gap-4">
                <UIcon
                  name="i-heroicons-map-pin"
                  class="text-primary-600 text-xl mt-1"
                />
                <div>
                  <p class="font-semibold">{{ $t('footer.address') }}</p>
                  <ContactInfo class="text-gray-600" />
                </div>
              </div>
              <div class="flex items-center gap-4">
                <UIcon
                  name="i-heroicons-phone"
                  class="text-primary-600 text-xl"
                />
                <div>
                  <p class="font-semibold">{{ $t('footer.phone') }}</p>
                  <p class="text-gray-600">+84 123 456 789</p>
                </div>
              </div>
              <div class="flex items-center gap-4">
                <UIcon
                  name="i-heroicons-envelope"
                  class="text-primary-600 text-xl"
                />
                <div>
                  <p class="font-semibold">{{ $t('footer.email') }}</p>
                  <p class="text-gray-600">info@sunshinehome.vn</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Social Media -->
          <div>
            <h4 class="text-lg font-bold mb-4">{{ $t('footer.followUs') }}</h4>
            <div class="flex gap-4">
              <a
                href="#"
                class="text-blue-600 hover:text-blue-800 transition-colors"
              >
                <UIcon
                  name="i-mdi-facebook"
                  class="text-2xl"
                />
              </a>
              <a
                href="#"
                class="text-pink-600 hover:text-pink-800 transition-colors"
              >
                <UIcon
                  name="i-mdi-instagram"
                  class="text-2xl"
                />
              </a>
              <a
                href="#"
                class="text-red-600 hover:text-red-800 transition-colors"
              >
                <UIcon
                  name="i-mdi-youtube"
                  class="text-2xl"
                />
              </a>
            </div>
          </div>
        </div>

        <!-- Contact Form -->
        <div>
          <UCard>
            <UForm
              :state="formState"
              @submit="onSubmit"
              class="space-y-6"
            >
              <UFormField
                :label="$t('contactSection.form.name')"
                name="name"
              >
                <UInput
                  v-model="formState.name"
                  size="lg"
                />
              </UFormField>

              <UFormField
                :label="$t('contactSection.form.email')"
                name="email"
              >
                <UInput
                  v-model="formState.email"
                  type="email"
                  size="lg"
                />
              </UFormField>

              <UFormField
                :label="$t('contactSection.form.subject')"
                name="subject"
              >
                <UInput
                  v-model="formState.subject"
                  size="lg"
                />
              </UFormField>

              <UFormField
                :label="$t('contactSection.form.message')"
                name="message"
              >
                <UTextarea
                  v-model="formState.message"
                  :rows="6"
                />
              </UFormField>

              <UButton
                type="submit"
                color="primary"
                size="lg"
                block
              >
                {{ $t('contactSection.form.submit') }}
              </UButton>
            </UForm>
          </UCard>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const formState = ref({
  name: '',
  email: '',
  subject: '',
  message: '',
});

const onSubmit = () => {
  // Handle form submission logic here

  // Show success message (you can use UNotifications here)

  // Reset form
  formState.value = {
    name: '',
    email: '',
    subject: '',
    message: '',
  };
};
</script>
