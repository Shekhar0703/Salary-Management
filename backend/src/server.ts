import express from "express";
import cors from "cors";
import employeeRoutes from "./routes/employeeRoutes";

const app = express();

app.use(cors());
app.use(express.json());

const PORT = 5000;

app.get("/", (_req, res) => {
  res.send("Salary Management API Running");
});

app.use("/employees", employeeRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});