import { Request, Response } from "express";
import prisma from "../lib/prisma";

export const getEmployees = async (
  _req: Request,
  res: Response
) => {
  try {
    const employees = await prisma.employee.findMany();

    res.json(employees);
  } catch (error) {
    res.status(500).json({
      error: "Failed to fetch employees"
    });
  }
};

export const createEmployee = async (
  req: Request,
  res: Response
) => {
  try {
    const {
      fullName,
      jobTitle,
      country,
      salary,
      department,
      employmentType
    } = req.body;

    if (
      !fullName ||
      !jobTitle ||
      !country ||
      !salary
    ) {
      return res.status(400).json({
        error: "Required fields missing"
      });
    }

    const employee = await prisma.employee.create({
      data: {
        fullName,
        jobTitle,
        country,
        salary,
        department,
        employmentType
      }
    });

    res.status(201).json(employee);
  } catch (error) {
    res.status(500).json({
      error: "Failed to create employee"
    });
  }
};
