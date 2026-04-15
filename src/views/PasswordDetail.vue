<template>
  <div v-if="entry" class="p-8">
    <!-- 表示モード -->
    <div v-if="!isEditing">
      <div class="flex justify-between items-start mb-8">
        <div>
          <h1 class="text-3xl font-bold text-gray-800">{{ entry.名前 }}</h1>
          <a :href="entry.URL" target="_blank" class="text-blue-500 hover:underline text-sm">
            {{ entry.URL }}
          </a>
        </div>
        <div class="flex gap-2">
          <button @click="isEditing = true" class="px-4 py-2 border border-gray-300 rounded hover:bg-gray-50 transition">
            編集
          </button>
          <button @click="handleDelete" class="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition">
            削除
          </button>
        </div>
      </div>

      <div class="space-y-6">
        <div class="bg-gray-50 p-4 rounded-lg">
          <label class="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">ユーザー名</label>
          <div class="text-lg font-mono text-gray-800 flex justify-between items-center">
            {{ entry.ユーザー名 }}
            <button @click="copyToClipboard(entry.ユーザー名)" class="text-xs text-blue-600 hover:underline">コピー</button>
          </div>
        </div>

        <div class="bg-gray-50 p-4 rounded-lg">
          <label class="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">パスワード</label>
          <div class="text-lg font-mono text-gray-800 flex justify-between items-center">
            <span>{{ showPassword ? entry.パスワード : '••••••••••••' }}</span>
            <div class="flex gap-3 text-xs">
              <button @click="showPassword = !showPassword" class="text-gray-600 hover:underline">
                {{ showPassword ? '隠す' : '表示' }}
              </button>
              <button @click="copyToClipboard(entry.パスワード)" class="text-blue-600 hover:underline">コピー</button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 編集モード -->
    <div v-else>
      <h2 class="text-xl font-bold mb-6 text-gray-800">エントリーを編集</h2>
      <!-- PasswordFormコンポーネントがある場合 -->
      <PasswordForm 
        :initialData="entry" 
        @save="handleUpdate" 
        @cancel="isEditing = false" 
      />
    </div>
  </div>

  <!-- データが見つからない場合 -->
  <div v-else class="h-full flex items-center justify-center text-gray-400">
    データが見つかりません
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { usePasswordStore } from '../store/passwordStore';
import { useRouter } from 'vue-router';
import PasswordForm from '../components/PasswordForm.vue';

const props = defineProps<{ id: string }>();
const store = usePasswordStore();
const router = useRouter();

const isEditing = ref(false);
const showPassword = ref(false);

// IDに基づいて表示するデータを探す
const entry = computed(() => {
  return store.passwords.find(p => p.id.toString() === props.id);
});

const handleUpdate = async (updatedData: any) => {
  await store.updateEntry({ ...updatedData, id: Number(props.id) });
  isEditing.value = false; // .value が必要です
};

const handleDelete = async () => {
  if (confirm('この項目を削除してもよろしいですか？')) {
    await store.deleteEntry(Number(props.id));
    router.push({ name: 'home' });
  }
};

const copyToClipboard = async (text: string) => {
  await navigator.clipboard.writeText(text);
  alert('コピーしました');
};
</script>