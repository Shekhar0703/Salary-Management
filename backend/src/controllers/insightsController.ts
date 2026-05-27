import { Request, Response } from "express";
import prisma from "../lib/prisma";

export const getSummary = async (_req: Request, res: Response) => {
  try {
    const summary = await prisma.employee.aggregate({
      _count: { id: true },
      _avg: { salary: true },
      _min: { salary: true },
      _max: { salary: true },
    });

    res.json({
      total: summary._count.id,
      avgSalary: summary._avg.salary ?? 0,
      minSalary: summary._min.salary ?? 0,
      maxSalary: summary._max.salary ?? 0,
    });
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch summary" });
  }
};

export const salaryByCountry = async (_req: Request, res: Response) => {
  try {
    const data = await prisma.employee.groupBy({
      by: ["country"],
      _avg: { salary: true },
      _min: { salary: true },
      _max: { salary: true },
      _count: { id: true },
    });

    res.json(
      data.map((d) => ({
        country: d.country,
        avgSalary: d._avg.salary ?? 0,
        minSalary: d._min.salary ?? 0,
        maxSalary: d._max.salary ?? 0,
        count: d._count.id,
      }))
    );
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch salary by country" });
  }
};

export const salaryByJobTitle = async (req: Request, res: Response) => {
  try {
    const country = req.query.country as string | undefined;

    const where = country ? { country } : undefined;

    const data = await prisma.employee.groupBy({
      by: ["jobTitle"],
      where,
      _avg: { salary: true },
      _count: { id: true },
    });

    res.json(
      data.map((d) => ({
        jobTitle: d.jobTitle,
        avgSalary: d._avg.salary ?? 0,
        count: d._count.id,
      }))
    );
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch salary by job title" });
  }
};
