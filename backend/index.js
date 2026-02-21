import express from "express";
import cors from "cors";
import leadRoute from "./routes/leadRoute.js";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api", leadRoute);

app.listen(3000, () => {
  console.log("Server running on port 3000");
});