import "dotenv/config";

import app from "./src/app.js";
import connectDB from "./src/config/db.js";

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();

    const server = app.listen(PORT, () => {
      console.log(`
====================================
  Portfolio Backend
====================================
  Environment: ${process.env.NODE_ENV || "development"}
  Server:      http://localhost:${PORT}
  API:         http://localhost:${PORT}/api/v1
  Health:      http://localhost:${PORT}/api/v1/health
====================================
      `);
    });

    return server;
  } catch (error) {
    console.error("Failed to start Portfolio Backend:", error.message);
    process.exit(1);
  }
};

startServer();
