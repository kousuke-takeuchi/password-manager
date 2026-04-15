import { defineStore } from 'pinia';
import { readExcel, saveExcel } from '../utils/excelHandler';

export interface PasswordEntry {
  id: number;
  名前: string;
  ユーザー名: string;
  パスワード: string;
  URL: string;
  作成日?: string;
}

export const usePasswordStore = defineStore('password', {
  state: () => ({
    passwords: [] as PasswordEntry[],
    // 起動時にlocalStorageからパスを取得して変数に入れる
    excelPath: localStorage.getItem('excel_path') || '', 
  }),
  actions: {
    async loadData() {
      if (!this.excelPath) return;
      try {
        const data = await readExcel(this.excelPath);
        // Excelの各行にIDを付与してstateに保存（これで一覧が更新される）
        this.passwords = data.map((item: any, index: number) => ({
          ...item,
          id: item.id || index // 既存のIDがあれば使い、なければインデックス
        }));
      } catch (error) {
        console.error("Failed to load Excel:", error);
        throw error;
      }
    },

    async addEntry(entry: Omit<PasswordEntry, 'id' | '作成日'>) {
      const now = new Date().toISOString();
      const newEntry: PasswordEntry = { 
        ...entry, 
        id: Date.now(),
        作成日: now // 現在時刻を保存
      };
      
      this.passwords = [...this.passwords, newEntry];
      await this.saveToDisk();
    },

    async updateEntry(updatedEntry: PasswordEntry) {
      const index = this.passwords.findIndex(p => p.id === updatedEntry.id);
      if (index !== -1) {
        this.passwords[index] = updatedEntry;
        await this.saveToDisk();
      }
    },

    async deleteEntry(id: number) {
      this.passwords = this.passwords.filter(p => p.id !== id);
      await this.saveToDisk();
    },

    async saveToDisk() {
      if (!this.excelPath) return;
      // Excel保存時はIDなどの管理用フィールドを除いて保存したい場合はここで調整
      await saveExcel(this.excelPath, this.passwords);
    },

    async importFromCsv(csvPath: string) {
      try {
        const data = await readExcel(csvPath); // xlsxライブラリはCSVも自動判別して読めます
        
        const importedEntries: PasswordEntry[] = data.map((item: any, index: number) => ({
          id: Date.now() + index,
          名前: item.name || '無題',
          URL: item.url || '',
          ユーザー名: item.username || '',
          パスワード: item.password || '',
          作成日: new Date().toISOString() // インポート時も作成日を入れる
        }));

        // 既存のデータと結合
        this.passwords = [...this.passwords, ...importedEntries];
        
        // Excelへ保存
        await this.saveToDisk();
        return importedEntries.length;
      } catch (error) {
        console.error("CSV Import Error:", error);
        throw error;
      }
    },
  }
});