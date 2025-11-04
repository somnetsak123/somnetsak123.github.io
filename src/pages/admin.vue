<template>
  <q-page class="q-pa-md">
    <div class="row justify-between items-center q-mb-md">
        <h1 class="text-h4">Admin Panel</h1>
        <q-btn label="Logout" color="negative" @click="handleLogout"/>
    </div>

    <!-- Add/Edit Form -->
    <q-card class="q-mb-md">
      <q-card-section>
        <h2 class="text-h6">{{ editingItem ? 'Edit Portfolio Item' : 'Add New Portfolio Item' }}</h2>
      </q-card-section>
      <q-card-section>
        <q-form @submit="onSubmit" class="q-gutter-md">
          <q-input
            filled
            v-model="form.title"
            label="Title"
            lazy-rules
            :rules="[ val => val && val.length > 0 || 'Please type something']"
          />
          <q-input
            filled
            type="textarea"
            v-model="form.content"
            label="Content"
          />
          <q-file
            v-model="form.image"
            label="Image"
            filled
            accept="image/*"
          >
            <template v-slot:prepend>
              <q-icon name="attach_file" />
            </template>
          </q-file>
          <div>
            <q-btn :label="editingItem ? 'Update Item' : 'Add Item'" type="submit" color="primary"/>
            <q-btn v-if="editingItem" label="Cancel" @click="cancelEdit" color="grey" class="q-ml-sm" />
          </div>
        </q-form>
      </q-card-section>
    </q-card>

    <!-- Existing Items List -->
    <q-card>
      <q-card-section>
        <h2 class="text-h6">Existing Portfolio Items</h2>
      </q-card-section>
      <q-list bordered separator>
        <q-item v-for="item in portfolioData" :key="item.id">
          <q-item-section>
            <q-item-label>{{ item.title }}</q-item-label>
            <q-item-label caption>{{ item.content }}</q-item-label>
          </q-item-section>
          <q-item-section side>
            <div class="q-gutter-sm">
              <q-btn size="sm" color="info" @click="startEdit(item)">Edit</q-btn>
              <q-btn size="sm" color="negative" @click="deleteItem(item.id)">Delete</q-btn>
            </div>
          </q-item-section>
        </q-item>
      </q-list>
    </q-card>
  </q-page>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';

const VITE_API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
const router = useRouter();

interface PortfolioItem {
  id: number;
  title: string;
  content: string;
  image: string[];
  sw: string[];
  type: number;
}

const portfolioData = ref<PortfolioItem[]>([]);
const editingItem = ref<PortfolioItem | null>(null);

const form = ref({
  title: '',
  content: '',
  image: null as File | null,
});

function getAuthHeaders() {
    const token = localStorage.getItem('authToken');
    return {
        'Authorization': `Bearer ${token}`
    };
}

async function fetchPortfolioData() {
  try {
    const response = await fetch(`${VITE_API_BASE_URL}/api/portfolio`); // This one is public
    if (!response.ok) {
      throw new Error('Network response was not ok');
    }
    portfolioData.value = await response.json();
  } catch (error) {
    console.error('There has been a problem with your fetch operation:', error);
  }
}

onMounted(fetchPortfolioData);

function startEdit(item: PortfolioItem) {
  editingItem.value = item;
  form.value.title = item.title;
  form.value.content = item.content;
  form.value.image = null; // Clear image input
}

function cancelEdit() {
  editingItem.value = null;
  resetForm();
}

function resetForm() {
    form.value.title = '';
    form.value.content = '';
    form.value.image = null;
}

async function onSubmit() {
  const formData = new FormData();
  formData.append('title', form.value.title);
  formData.append('content', form.value.content);
  if (form.value.image) {
    formData.append('image', form.value.image);
  }

  const headers = getAuthHeaders();

  if (editingItem.value) {
    // Update logic
    try {
      const response = await fetch(`${VITE_API_BASE_URL}/api/portfolio/${editingItem.value.id}`, {
        method: 'PUT',
        headers: headers,
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Network response was not ok');
      }

      cancelEdit();
      await fetchPortfolioData(); // Refresh list
    } catch (error) {
      console.error('Error:', error);
    }

  } else {
    // Create logic
    try {
      const response = await fetch(`${VITE_API_BASE_URL}/api/portfolio`, {
        method: 'POST',
        headers: headers,
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Network response was not ok');
      }

      resetForm();
      await fetchPortfolioData(); // Refresh list
    } catch (error) {
      console.error('Error:', error);
    }
  }
}

async function deleteItem(id: number) {
  try {
    const response = await fetch(`${VITE_API_BASE_URL}/api/portfolio/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders(),
    });

    if (!response.ok) {
      throw new Error('Network response was not ok');
    }

    await fetchPortfolioData(); // Refresh list
  } catch (error) {
    console.error('Error:', error);
  }
}

function handleLogout() {
    localStorage.removeItem('authToken');
    router.push('/login');
}
</script>
