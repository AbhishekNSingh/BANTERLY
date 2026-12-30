import http from "http";
import app from "./src/app.js";
import connectDb from "./src/config/db.js";
import { config } from "./src/config/config.js";

const start = async () => {
  try {
    await connectDb();
    const server = http.createServer(app);
    server.listen(config.PORT, () => {
      console.log(`Server is live on port ${config.PORT}`);
    });
  } catch (error) {
    console.log("Error in starting the server", error.message);
    process.exit(1);
  }
};

start();
