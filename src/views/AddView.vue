<template>
  <div class="min-h-screen bg-gray-100 p-12">
    <div class="max-w-2xl mx-auto">
      <button @click="$router.back()" class="mb-4 text-gray-600">← 戻る</button>
      <h1 class="text-2xl font-bold mb-6">新しいパスワードを追加</h1>
      <PasswordForm @save="handleSave" @cancel="$router.back()" />
    </div>
  </div>
</template>

<script setup lang="ts">
import PasswordForm from '../components/PasswordForm.vue';
import { usePasswordStore } from '../store/passwordStore';
import { useRouter } from 'vue-router';

const store = usePasswordStore();
const router = useRouter();

const handleSave = async (data: any) => {
  await store.addEntry(data);
  router.push({ name: 'home' });
};
</script>