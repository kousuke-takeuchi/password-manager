<template>
  <div class="p-10 max-w-2xl mx-auto">
    <button @click="$router.push('/')" class="mb-6 text-blue-600 hover:underline flex items-center gap-1">
      <span>←</span> 一覧に戻る
    </button>
    
    <h1 class="text-2xl font-bold mb-8">設定</h1>

    <!-- Excelファイル設定セクション -->
    <section class="bg-white p-6 border rounded-lg shadow-sm mb-8">
      <h2 class="text-lg font-bold mb-4">データベース設定</h2>
      <label class="block text-sm font-bold mb-2">使用するExcelファイル</label>
      <div class="flex gap-2">
        <input 
          type="text" 
          :value="store.excelPath" 
          readonly 
          class="flex-1 border p-2 rounded bg-gray-50 text-sm"
        />
        <button @click="selectFile" class="bg-gray-800 text-white px-4 py-2 rounded text-sm hover:bg-black transition">
          参照...
        </button>
      </div>
    </section>

    <!-- インポートセクション -->
    <section class="bg-white p-6 border rounded-lg shadow-sm">
      <h2 class="text-lg font-bold mb-2">データのインポート</h2>
      <p class="text-sm text-gray-600 mb-4">
        Chromeからエクスポートしたパスワード（CSV）を現在のExcelに追加します。
      </p>
      
      <button 
        @click="handleCsvImport" 
        :disabled="!store.excelPath"
        class="border border-blue-600 text-blue-600 px-4 py-2 rounded text-sm hover:bg-blue-50 transition disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Chromeパスワード(CSV)をインポート
      </button>
      <p v-if="!store.excelPath" class="mt-2 text-xs text-red-500 font-medium">
        ※ 先にExcelデータベースを選択してください
      </p>
    </section>
  </div>
</template>

<script setup lang="ts">
import { usePasswordStore } from '../store/passwordStore';
import { open, message } from '@tauri-apps/plugin-dialog';

const store = usePasswordStore();

// Excelファイル選択（既存）
const selectFile = async () => { /* ...前の実装と同じ... */ };

// CSVインポート
const handleCsvImport = async () => {
  try {
    const selected = await open({
      multiple: false,
      filters: [{ name: 'CSV', extensions: ['csv'] }]
    });
    
    if (selected && typeof selected === 'string') {
      const count = await store.importFromCsv(selected);
      await message(`${count}件のパスワードをインポートし、Excelに保存しました。`, { 
        title: 'インポート成功', 
        kind: 'info' 
      });
    }
  } catch (err) {
    await message('CSVの読み込みに失敗しました。ファイルの形式を確認してください。', { 
      title: 'エラー', 
      kind: 'error' 
    });
  }
};
</script>