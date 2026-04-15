<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { usePasswordStore } from '../store/passwordStore';

const router = useRouter();
const route = useRoute();
const store = usePasswordStore();

// 検索キーワード
const searchQuery = ref('');
// 並び替えの基準 (name: 名前, date: 作成日)
const sortBy = ref<'name' | 'date'>('name');
// 並び替えの順序 (asc: 昇順, desc: 降順)
const sortOrder = ref<'asc' | 'desc'>('asc');

// 検索と並び替えを適用したリスト
const filteredAndSortedList = computed(() => {
  // 1. まず検索フィルタリング
  let list = store.passwords.filter(p => {
    const query = searchQuery.value.toLowerCase();
    return (
      p.名前.toLowerCase().includes(query) || 
      p.URL.toLowerCase().includes(query) ||
      p.ユーザー名.toLowerCase().includes(query)
    );
  });

  // 2. 次に並び替え
  list.sort((a, b) => {
    let modifier = sortOrder.value === 'asc' ? 1 : -1;
    
    if (sortBy.value === 'name') {
      return a.名前.localeCompare(b.名前, 'ja') * modifier;
    } else {
      // 作成日（なければID）で比較
      const dateA = a.作成日 || a.id.toString();
      const dateB = b.作成日 || b.id.toString();
      return dateA.localeCompare(dateB) * modifier;
    }
  });

  return list;
});

const goToDetail = (id: number) => {
  router.push({ name: 'detail', params: { id } });
};

onMounted(async () => {
  if (store.excelPath && store.passwords.length === 0) {
    await store.loadData();
  }
});
</script>

<template>
  <div class="flex h-screen overflow-hidden bg-gray-100 text-gray-900">
    <aside class="w-80 border-r bg-white flex flex-col shadow-lg">
      <!-- ヘッダーと検索窓 -->
      <div class="p-4 border-b bg-gray-50 space-y-3">
        <div class="flex justify-between items-center">
          <h2 class="font-bold text-lg text-gray-700">パスワード一覧</h2>
          <router-link to="/add" class="bg-blue-600 text-white p-1 px-3 rounded text-sm hover:bg-blue-700 font-bold">+ 新規</router-link>
        </div>
        
        <!-- 検索入力 -->
        <div class="relative">
          <input 
            v-model="searchQuery"
            type="text" 
            placeholder="検索 (名前、URL...)" 
            class="w-full pl-8 pr-3 py-1.5 border rounded-md text-sm focus:ring-2 focus:ring-blue-500 outline-none"
          />
          <span class="absolute left-2.5 top-2 text-gray-400 text-xs">🔍</span>
        </div>

        <!-- 並び替えコントロール -->
        <div class="flex items-center justify-between text-[10px] text-gray-500 font-bold uppercase tracking-wider">
          <div class="flex gap-2">
            <button 
              @click="sortBy = 'name'" 
              :class="sortBy === 'name' ? 'text-blue-600 underline' : ''"
            >名前順</button>
            <button 
              @click="sortBy = 'date'" 
              :class="sortBy === 'date' ? 'text-blue-600 underline' : ''"
            >作成日順</button>
          </div>
          <button @click="sortOrder = sortOrder === 'asc' ? 'desc' : 'asc'">
            {{ sortOrder === 'asc' ? '▲ 昇順' : '▼ 降順' }}
          </button>
        </div>
      </div>
      
      <!-- リストエリア -->
      <div class="flex-1 overflow-y-auto custom-scrollbar">
        <div 
          v-for="item in filteredAndSortedList" 
          :key="item.id"
          @click="goToDetail(item.id)"
          class="p-4 border-b cursor-pointer hover:bg-blue-50 transition-all border-l-4"
          :class="route.params.id == item.id.toString() ? 'bg-blue-50 border-l-blue-600' : 'border-l-transparent'"
        >
          <div class="font-bold text-sm text-gray-800 truncate">{{ item.名前 }}</div>
          <div class="text-[11px] text-gray-400 truncate mt-0.5">{{ item.URL }}</div>
        </div>
        
        <div v-if="filteredAndSortedList.length === 0" class="p-10 text-center text-gray-400 text-sm italic">
          項目が見つかりません
        </div>
      </div>

      <div class="p-3 border-t bg-gray-50 text-center">
        <router-link to="/settings" class="text-xs text-gray-400 hover:text-gray-600 transition-colors">⚙ 設定画面へ</router-link>
      </div>
    </aside>

    <main class="flex-1 bg-white shadow-inner">
      <router-view />
    </main>
  </div>
</template>

<style scoped>
.custom-scrollbar::-webkit-scrollbar {
  width: 4px;
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background: #e2e8f0;
  border-radius: 10px;
}
</style>