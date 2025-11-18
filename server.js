import express from "express";
import cors from "cors";
import buffaloRoutes from "./routes/buffaloRoutes.js";

const app = express();

// Enable CORS for React
app.use(cors({
  origin: ["http://localhost:3000","http://localhost:5173"],
  methods: ["GET", "POST"], 
  allowedHeaders: ["Content-Type"]
}));

app.use(express.json());

// API routes
app.use("/api", buffaloRoutes);

// Start server
app.listen(4000, () => {
  console.log("Server running on port 4000");
});
