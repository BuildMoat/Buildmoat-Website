import session from "express-session";
import connectPgSimple from "connect-pg-simple";
import pg from "pg";

/**
 * Admin login sessions, kept in the "session" table so they survive restarts.
 * The table is created by docs/session-table.sql, never by the app itself.
 */
export function createSessionStore(): session.Store {
  // Deliberately no NEON_DATABASE_URL fallback: that name has been used for a
  // development database, and production sessions must not land there.
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error("DATABASE_URL environment variable is not set (required for admin sessions)");
  }

  const pool = new pg.Pool({
    connectionString,
    max: 3,
    idleTimeoutMillis: 30_000,
    connectionTimeoutMillis: 10_000,
  });

  // Neon closes idle connections. Without a listener, that would surface as an
  // uncaught exception and stop the server.
  pool.on("error", (error) => {
    console.error("[sessions] idle database connection closed:", error.message);
  });

  const PgStore = connectPgSimple(session);
  return new PgStore({
    pool,
    tableName: "session",
    createTableIfMissing: false,
    pruneSessionInterval: 24 * 60 * 60, // daily, so pruning does not keep Neon awake
  });
}
