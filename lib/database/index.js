/**
 * Unified Database Layer
 * Automatically switches between dev and production engines
 * 
 * Usage in your app:
 * 
 * import { runQuery } from '@/lib/database';
 * 
 * const users = await runQuery(
 *   "SELECT * FROM users WHERE active = ?",
 *   [1]
 * );
 */

import { runDevQuery } from "./engine.dev";
import { runLocalQuery } from "./engine.local";

// In Expo, __DEV__ is available globally
const isDev = typeof __DEV__ !== 'undefined' ? __DEV__ : process.env.NODE_ENV === 'development';

export async function runQuery(sql, params = []) {
  try {
    if (isDev) {
      // Development: Use HTTP connection to SQL-Kite
      return await runDevQuery(sql, params);
    } else {
      // Production: Use local SQLite database
      return await runLocalQuery(sql, params);
    }
  } catch (error) {
    console.error("Database Error:", error);
    throw error;
  }
}

// Export individual engines for advanced use cases
export { runDevQuery, runLocalQuery };
