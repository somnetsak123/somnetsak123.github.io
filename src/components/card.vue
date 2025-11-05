<script setup lang="ts">
import { ref, computed } from 'vue'

const props = defineProps<{
  link?: string
  image: string[]
  title: string
  content: string
  sw: string[]
}>()

const imageFullscreen = ref<boolean>(false)

const slide = ref(0)

const gradientPairs = [
  // A curated list of modern gradient pairs
  ['from-purple-500', 'to-indigo-600'],
  ['from-sky-400', 'to-cyan-500'],
  ['from-emerald-400', 'to-teal-500'],
  ['from-rose-400', 'to-red-500'],
  ['from-amber-400', 'to-orange-500'],
  ['from-fuchsia-500', 'to-pink-600'],
];

const getRandomGradient = () => {
  const randomIndex = Math.floor(Math.random() * gradientPairs.length)
  return gradientPairs[randomIndex]
}

const randomGradientClasses = computed(() => {
  const [fromClass, toClass] = getRandomGradient()
  return `tw:bg-gradient-to-br tw:${fromClass} tw:${toClass}`
})
</script>

<template>
  <div class="q-pa-sm">
    <div
      class="project-card tw:rounded-xl tw:shadow-lg tw:overflow-hidden tw:h-full glass-effect card-hover"
      :class="randomGradientClasses"
    >
      <div class="tw:w-full tw:flex tw:items-center tw:justify-center">
        <q-carousel
          class="tw:w-full"
          height="300px"
          animated
          v-model="slide"
          v-model:fullscreen="imageFullscreen"
          :arrows="props.image.length > 1"
          :navigation="props.image.length > 1"
          infinite
        >
          <q-carousel-slide v-for="(v, i) in props.image" :name="i" :key="i">
            <q-img :src="v" :alt="props.title" class="tw:w-full tw:h-full tw:object-cover"/>
          </q-carousel-slide>

          <template v-slot:control>
            <q-carousel-control position="bottom-right" :offset="[18, 18]">
              <q-btn
                push
                round
                dense
                color="white"
                text-color="primary"
                :icon="imageFullscreen ? 'fullscreen_exit' : 'fullscreen'"
                @click="imageFullscreen = !imageFullscreen"
                :aria-label="imageFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'"
              />
            </q-carousel-control>
          </template>
        </q-carousel>
      </div>
      <div class="tw:p-6 tw:text-white">
        <a :href="props.link" target="_blank" class="tw:text-white hover:tw:underline">
          <h3 class="tw:text-2xl tw:font-bold tw:mb-2">{{ props.title }}</h3>
        </a>

        <p class="tw:mb-4 tw:opacity-90">
          {{ props.content }}
        </p>
        <div class="tw:flex tw:flex-wrap tw:gap-2 tw:mb-4">
          <span
            v-for="tech in props.sw"
            :key="tech"
            class="tw:bg-white/20 tw:text-white tw:px-3 tw:py-1 tw:rounded-full tw:text-xs tw:font-semibold"
          >
            {{ tech }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.glass-effect {
  background-color: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.card-hover {
  transition: all 0.3s ease-in-out;
}

.card-hover:hover {
  transform: translateY(-10px) scale(1.03);
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
}
</style>
