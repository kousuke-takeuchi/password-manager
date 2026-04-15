<script setup lang="ts">
import { onMounted } from 'vue';
import { usePasswordStore } from './store/passwordStore';

const store = usePasswordStore();

// アプリが起動して画面が準備できた瞬間に実行される
onMounted(async () => {
  // localStorageからパスが復元されているか確認
  if (store.excelPath) {
    try {
      console.log("起動時の自動読み込み開始:", store.excelPath);
      await store.loadData();
    } catch (error) {
      console.error("起動時の読み込みに失敗しました:", error);
    }
  }
});
</script>

<template>
  <router-view />
</template>

<style>
/* 以前のスタイル設定 */
html, body, #app {
  height: 100%;
  margin: 0;
  overflow: hidden;
}
</style>