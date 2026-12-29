import "dotenv/config";

import app from "./src/app.js";

const PORT = process.env.PORT || 5000;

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

export default server;
