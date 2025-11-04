<template>
  <q-page class="flex flex-center">
    <q-card style="width: 350px;">
      <q-card-section>
        <div class="text-h6">Login</div>
      </q-card-section>

      <q-card-section>
        <q-form @submit="handleLogin" class="q-gutter-md">
          <q-input
            filled
            v-model="username"
            label="Username"
            lazy-rules
            :rules="[ val => val && val.length > 0 || 'Please type your username']"
          />

          <q-input
            filled
            type="password"
            v-model="password"
            label="Password"
            lazy-rules
            :rules="[ val => val && val.length > 0 || 'Please type your password']"
          />

          <div v-if="error" class="text-negative">{{ error }}</div>

          <div>
            <q-btn label="Login" type="submit" color="primary" class="full-width"/>
          </div>
        </q-form>
      </q-card-section>
    </q-card>
  </q-page>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();
const username = ref('');
const password = ref('');
const error = ref('');

const VITE_API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

async function handleLogin() {
  try {
    const response = await fetch(`${VITE_API_BASE_URL}/api/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        username: username.value,
        password: password.value,
      }),
    });

    if (!response.ok) {
      throw new Error('Invalid credentials');
    }

    const { token } = await response.json();
    localStorage.setItem('authToken', token);
    router.push('/admin');
  } catch (err) {
    error.value = (err as Error).message;
  }
}
</script>
