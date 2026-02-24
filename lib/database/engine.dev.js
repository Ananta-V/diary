/**
 * Development Database Engine
 * Connects to SQL-Kite server via HTTP
 * Used during development only
 * 
 * ✅ LOCKED TO MAIN BRANCH
 * The API is hardcoded to ONLY query the 'main' branch.
 * You can switch branches in SQL-Kite Studio without affecting your app.
 * Your app will always query main.
 * 
 * Port Configuration:
 * 1. Set SQL_KITE_PORT environment variable
 * 2. Or update DEFAULT_PORT below
 * 3. Port is shown when you run: sql-kite start <project>
 */

const DEFAULT_PORT = 3000;

// Auto-detect port from environment or use default
const getApiUrl = () => {
  const port = process.env.SQL_KITE_PORT || DEFAULT_PORT;
  return "http://localhost:" + port;
};

export async function runDevQuery(sql, params = []) {
  try {
    const apiUrl = getApiUrl();
    const res = await fetch(apiUrl + "/api/query", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sql, params }),
    });

    const data = await res.json();

    if (!data.ok) {
      throw new Error(data.error || "Query failed");
    }

    return data.result;
  } catch (error) {
    console.error("Dev database error:", error);
    console.error("Make sure SQL-Kite is running on port " + (process.env.SQL_KITE_PORT || DEFAULT_PORT));
    throw error;
  }
}
