import express from "express";
import { getSummary, salaryByCountry, salaryByJobTitle } from "../controllers/insightsController";

const router = express.Router();

router.get("/summary", getSummary);
router.get("/by-country", salaryByCountry);
router.get("/by-job", salaryByJobTitle);

export default router;
