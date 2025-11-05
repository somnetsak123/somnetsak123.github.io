<script setup lang="ts">
import { computed } from 'vue'
import { RouterView, useRoute } from 'vue-router'

const route = useRoute()

// Computed property to determine if the header should be shown
const showHeader = computed(() => {
  return !['/login', '/admin'].includes(route.path)
})
</script>

<template>
  <q-layout view="hHh lpR fFf" :class="`${$q.dark.isActive ? 'dark' : ''}`">
    <!-- Conditionally render the header -->
    <q-header v-if="showHeader" class="shadow-lg tw:z-10">
      <q-toolbar
        class="q-pa-md tw:flex tw:gap-2 surface-0 tw:text-black tw:dark:text-white tw:z-10"
      >
        <div class="tw:text-3xl text-weight-bold">Portfolio</div>
        <q-space />

        <!-- Mobile Menu -->
        <q-btn
          v-if="$q.screen.lt.sm"
          class="tw:transition tw:hover:scale-110"
          flat
          dense
          icon="mdi-menu"
        >
          <q-menu>
            <q-list class="tw:min-w-[150px] tw:text-black tw:dark:text-white">
              <q-item clickable v-close-popup href="#หน้าแรก">
                <q-item-section>หน้าแรก</q-item-section>
              </q-item>
              <q-item clickable v-close-popup href="#เกี่ยวกับฉัน">
                <q-item-section>เกี่ยวกับ</q-item-section>
              </q-item>
              <q-item clickable v-close-popup href="#ผลงาน">
                <q-item-section>ผลงาน</q-item-section>
              </q-item>
              <q-item clickable v-close-popup href="#ติดต่อ">
                <q-item-section>ติดต่อ</q-item-section>
              </q-item>
            </q-list>
          </q-menu>
        </q-btn>

        <!-- Desktop Menu -->
        <div v-else>
          <q-btn class="tw:transition tw:hover:scale-110" flat dense label="หน้าแรก" href="#หน้าแรก" />
          <q-btn class="tw:transition tw:hover:scale-110" flat dense label="เกี่ยวกับ" href="#เกี่ยวกับฉัน" />
          <q-btn class="tw:transition tw:hover:scale-110" flat dense label="ผลงาน" href="#ผลงาน" />
          <q-btn class="tw:transition tw:hover:scale-110" flat dense label="ติดต่อ" href="#ติดต่อ" />
        </div>

        <!-- Dark Mode Toggle -->
        <q-btn
          class="tw:transition tw:hover:scale-110"
          flat
          dense
          round
          @click="() => $q.dark.toggle()"
        >
          <q-icon name="mdi-theme-light-dark" size="18px" class="tw:opacity-50" />
        </q-btn>
      </q-toolbar>
    </q-header>

    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<style>
.q-btn:hover {
  color: #c93cd6 !important;
}

.shadow-lg {
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05) !important;
}
</style>
