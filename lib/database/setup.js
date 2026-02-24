import { Asset } from "expo-asset";
import * as FileSystem from "expo-file-system";
import * as SQLite from "expo-sqlite";

const DB_NAME = "main.db";

export async function initDatabase() {
  const dbPath = FileSystem.documentDirectory + DB_NAME;

  const fileInfo = await FileSystem.getInfoAsync(dbPath);

  if (!fileInfo.exists) {
    const asset = Asset.fromModule(require("../../assets/main.db"));
    await asset.downloadAsync();

    if (!asset.localUri) {
      throw new Error("Failed to load database asset");
    }

    await FileSystem.copyAsync({
      from: asset.localUri,
      to: dbPath,
    });
  }

  // ✅ THIS is the correct method now
  const db = await SQLite.openDatabaseAsync(DB_NAME);

  await db.execAsync("PRAGMA journal_mode = WAL;");

  return db;
}