<template>
  <div class="space-y-4 max-w-lg mx-auto p-6 bg-white shadow rounded">
    <div>
      <label class="block text-sm font-medium">名前</label>
      <input v-model="localData.名前" type="text" class="w-full border p-2 rounded" />
    </div>
    <div>
      <label class="block text-sm font-medium">ユーザー名</label>
      <input v-model="localData.ユーザー名" type="text" class="w-full border p-2 rounded" />
    </div>
    <div>
      <label class="block text-sm font-medium">パスワード</label>
      <input v-model="localData.パスワード" type="password" class="w-full border p-2 rounded" />
    </div>
    <div>
      <label class="block text-sm font-medium">URL</label>
      <input v-model="localData.URL" type="text" class="w-full border p-2 rounded" />
    </div>
    <div class="flex justify-end gap-2 pt-4">
      <button @click="$emit('cancel')" class="px-4 py-2 bg-gray-200 rounded">キャンセル</button>
      <button @click="$emit('save', localData)" class="px-4 py-2 bg-blue-600 text-white rounded">保存</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue';
const props = defineProps<{ initialData?: any }>();
const localData = reactive({ 
  名前: '', ユーザー名: '', パスワード: '', URL: '', 
  ...props.initialData 
});
defineEmits(['save', 'cancel']);
</script>