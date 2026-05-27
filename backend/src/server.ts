import express from "express";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

const PORT = 5000;

app.get("/", (_req, res) => {
  res.send("Salary Management API Running");
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});