<script setup>
import Chatbot from '~/components/Chatbot.vue'

useHead({
  title: 'Home',
});
</script>

<template>
  <div>
    <HeroSection id="hero"/>
    <AboutSection id="about" />
    <ProgramsSection id="programs" />
    <SuccessStoriesSection id="stories" />
    <DonateSection id="donate"/>
    <ImageGallery id="gallery" />
    <!-- <ContactSection /> -->
    <Chatbot />
  </div>
</template>

