require("dotenv").config();
const app = require("./app");
const { verifyDatabaseConnection } = require("./config/db");

const PORT = Number(process.env.PORT || 5000);

async function startServer() {
  try {
    await verifyDatabaseConnection();
  } catch (error) {
    console.warn("Warning: MySQL connection check failed on startup:", error.message);
  }

  app.listen(PORT, () => {
    console.log(`Student Management REST API listening on http://localhost:${PORT}`);
  });
}

startServer();
