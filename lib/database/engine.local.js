/**
 * Local Database Engine
 * Connects to local SQLite database using expo-sqlite
 * Used in production builds
 * 
 * IMPORTANT: Install expo-sqlite first:
 * npx expo install expo-sqlite
 */

import * as SQLite from "expo-sqlite";

let db = null;

async function getDb() {
  if (db) return db;

  db = await SQLite.openDatabaseAsync("main.db");
  await db.execAsync("PRAGMA journal_mode = WAL;");
  return db;
}

export async function runLocalQuery(sql, params = []) {
  const database = await getDb();

  // SELECT queries
  if (sql.trim().toUpperCase().startsWith("SELECT")) {
    const rows = await database.getAllAsync(sql, params);
    return rows;
  }

  // INSERT / UPDATE / DELETE
  const result = await database.runAsync(sql, params);
  return result;
}