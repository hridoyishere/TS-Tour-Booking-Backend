import express, { Request, Response } from "express";
import cors from "cors";
import dotenv from "dotenv";
import postgresDB from "./config/postgres.js";
import mongoDB from "./config/mongodb.js";
//Files
import authRoutes from "./routes/auth.route.js";
import tourRoutes from "./admin.routes/tour.route.js";
dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 5000;

// Middleware
app.use(express.json());
app.use(cors());

app.get("/", (req: Request, res: Response) => {
  res.json({ message: "Hello from TypeScript + Node.js!" });
});

// Users Routes
app.use("/api", authRoutes);

// Admin Routes
app.use("/api/tours", tourRoutes);

// Start server
async function startServer(): Promise<void> {
  try {
    // PostgreSQL
    await postgresDB.query("SELECT NOW()");
    console.log("PostgreSQL connected successfully!");

    //MongoDB
    await mongoDB();

    app.listen(PORT, "0.0.0.0", () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error);
    await postgresDB.end();
    process.exit(1);
  }
}

startServer();
