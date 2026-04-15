import { readFile, writeFile } from '@tauri-apps/plugin-fs';
import * as XLSX from 'xlsx';

export const readExcel = async (filePath: string) => {
  const data = await readFile(filePath); // readBinaryFile は readFile になりました
  const workbook = XLSX.read(data, { type: 'array' });
  const sheetName = workbook.SheetNames[0];
  const sheet = workbook.Sheets[sheetName];
  return XLSX.utils.sheet_to_json(sheet);
};

export const saveExcel = async (filePath: string, jsonData: any[]) => {
  const worksheet = XLSX.utils.json_to_sheet(jsonData);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Passwords");
  const excelBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
  await writeFile(filePath, new Uint8Array(excelBuffer)); // writeBinaryFile は writeFile になりました
};