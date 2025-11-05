<script setup lang="ts">
import Card from '@/components/card.vue'
import Contact from '@/components/contact.vue'
import { ref, onMounted, computed } from 'vue'

const VITE_API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const btnToggle = ref<string>('1')
const portfolioData = ref<any[]>([])

onMounted(async () => {
  try {
    const response = await fetch(`${VITE_API_BASE_URL}/api/portfolio`)
    if (!response.ok) {
      throw new Error('Network response was not ok')
    }
    portfolioData.value = await response.json()
  } catch (error) {
    console.error('There has been a problem with your fetch operation:', error)
  }
})

const filteredPortfolio = computed(() => {
  return portfolioData.value.filter((v) => {
    if (btnToggle.value === '1') return true
    return btnToggle.value === String(v.type)
  })
})

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}
</script>

<template>
  <q-card-section
    id="หน้าแรก"
    class="q-pa-md tw:h-screen tw:text-black bg-linear-violet tw:grid tw:grid-rows-3 tw:gap-3 tw:justify-items-center tw:items-center"
  >
    <q-btn round class="q-pa-sm surface-0" aria-label="My Avatar">
      <q-avatar size="100px"> 👨‍💻 </q-avatar>
    </q-btn>

    <div class="tw:flex tw:flex-col tw:items-center">
      <h1 class="tw:text-white tw:text-5xl tw:md:text-6xl tw:font-bold tw:mb-4">สวัสดี ฉันคือ</h1>
      <h2
        class="tw:text-3xl tw:md:text-4xl tw:font-light tw:mb-6 tw:text-white tw:text-center"
      >
        นักพัฒนาเว็บไซต์
      </h2>
      <p class="tw:text-white tw:text-xl tw:mb-8 tw:max-w-2xl tw:mx-auto text-center">
        ยินดีต้อนรับสู่เว็บไซต์ผลงานของฉัน ที่นี่คุณจะได้เห็นโปรเจกต์และทักษะต่างๆ ที่ฉันได้พัฒนามา
      </p>
    </div>

    <div class="tw:text-black tw:dark:text-white">
      <q-btn
        class="tw:transition tw:delay-75 tw:duration-75 tw:hover:scale-110 surface-0"
        size="xl"
        unelevated
        rounded
        @click="scrollTo('ผลงาน')"
        label="ดูผลงาน"
      >
      </q-btn>
    </div>
  </q-card-section>

  <q-card-section
    id="เกี่ยวกับฉัน"
    class="q-pa-md tw:text-black tw:dark:text-white surface-0 tw:grid tw:gap-3 tw:justify-items-center tw:items-center"
  >
    <h3 class="tw:font-bold tw:text-4xl q-mt-auto">เกี่ยวกับฉัน</h3>
    <div class="tw:flex tw:flex-col md:tw:flex-row tw:gap-8 tw:items-start">
      <div class="tw:grid tw:justify-items-center">
        <q-btn
          round
          class="bg-linear-violet"
          href="pdf/Portfolio-1.pdf"
          target="_blank"
          aria-label="Download my portfolio as a PDF"
        >
          <q-avatar size="100px">🎨 </q-avatar>
        </q-btn>
      </div>
      <div class="tw:max-w-2xl">
        <h4 class="tw:text-2xl tw:font-semibold q-mb-md">นักสร้างสรรค์ดิจิทัล</h4>
        <p class="tw:leading-relaxed tw:indent-8">
          สวัสดีครับ! ผม เน็ต (ธนพนธ์ แสงจันทร์) ตอนนี้อายุ 24 ปีครับ ผมจบปริญญาตรีด้าน
          วิศวกรรมคอมพิวเตอร์ จาก มหาวิทยาลัยเทคโนโลยีราชมงคลล้านนา ด้วยเกรด 3.62
        </p>
        <p class="tw:leading-relaxed tw:indent-8">
          และตอนนี้ก็ทำงานที่ บริษัท คาโม มายล์ จำกัด ซึ่งผมได้ทำทั้งส่วน Front-end และงาน Back-end
          ควบคู่กันไปครับ
        </p>

        <h4 class="tw:text-2xl tw:font-semibold q-mb-md">สไตล์การทำงานและตัวตน</h4>
        <p class="tw:leading-relaxed tw:indent-8">
          ในชีวิตจริง ผมอาจจะเป็นคนเงียบ ๆ ขี้อาย และ พูดไม่ค่อยเก่ง เท่าไหร่ (หัวเราะ)
          แต่เวลาทำงานผมจะ ตั้งใจและทุ่มเท ให้กับโปรเจกต์อย่างเต็มที่ครับ
          ผมเชื่อว่าการออกแบบที่ดีต้องมาพร้อมกับฟังก์ชันที่ใช้งานได้จริงเสมอ
        </p>
        <div class="tw:flex tw:flex-row tw:gap-2 tw:mt-4">
          <span
            class="tw:bg-green-100 tw:text-green-800 q-px-sm tw:rounded-full tw:text-sm tw:font-medium"
            >Front-End</span
          >
          <span
            class="tw:bg-purple-100 tw:text-purple-800 q-px-sm tw:rounded-full tw:text-sm tw:font-medium"
            >Back-End</span
          >
        </div>
      </div>
    </div>
  </q-card-section>

  <q-card-section
    id="ผลงาน"
    class="q-pa-md tw:text-black tw:dark:text-white surface-1 tw:flex tw:flex-col tw:gap-3 tw:items-center"
  >
    <div class="text-center">
      <h3 class="tw:font-bold tw:text-4xl">ผลงานของฉัน</h3>
      <div class="q-pa-md">
        <q-btn-toggle
          class="surface-0"
          v-model="btnToggle"
          rounded
          toggle-color="accent"
          size="1rem"
          :options="[
            { label: 'ทั้งหมด', value: '1' },
            { label: 'อบรม', value: '3' },
            { label: 'เว็บไซต์', value: '2' },
          ]"
        />
      </div>
    </div>

    <TransitionGroup
      tag="div"
      name="list"
      class="tw:grid tw:md:grid-cols-2 tw:gap-3 text-center"
    >
      <Card
        v-for="v in filteredPortfolio"
        :key="v.id"
        :link="v.link"
        :image="v.image"
        :title="v.title"
        :content="v.content"
        :sw="v.sw"
        class="tw:min-h-[600px]"
      />
    </TransitionGroup>
  </q-card-section>

  <Contact id="ติดต่อ" />
</template>

<style scoped>
.bg-linear-violet {
  background: linear-gradient(-45deg, #5f2c82, #5076e0);
}

.list-move,
.list-enter-active,
.list-leave-active {
  transition: all 0.5s cubic-bezier(0.55, 0, 0.1, 1);
}

.list-enter-from,
.list-leave-to {
  opacity: 0;
  transform: scale(0.8);
}

.list-leave-active {
  position: absolute;
}
</style>
