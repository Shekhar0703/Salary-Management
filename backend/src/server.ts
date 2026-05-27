import express from "express";
import cors from "cors";
import employeeRoutes from "./routes/employeeRoutes";
import insightsRoutes from "./routes/insightsRoutes";

const app = express();

app.use(cors());
app.use(express.json());

const PORT = 5000;

app.get("/", (_req, res) => {
  res.send("Salary Management API Running");
});

app.use("/employees", employeeRoutes);
app.use("/insights", insightsRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});