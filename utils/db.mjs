import pg from "pg";
const { Pool } = pg;

const isLocal =
  process.env.CONNECTION_STRING?.includes("localhost") ||
  process.env.CONNECTION_STRING?.includes("127.0.0.1");

const connectionPool = new Pool({
  connectionString: process.env.CONNECTION_STRING,
  ssl: isLocal ? false : { rejectUnauthorized: false },
});

export default connectionPool;