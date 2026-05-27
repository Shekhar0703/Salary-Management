import { Request, Response } from "express";
import prisma from "../lib/prisma";

export const getEmployees = async (
  req: Request,
  res: Response
) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;
    const search = (req.query.search as string) || undefined;
    const country = (req.query.country as string) || undefined;

    const where: any = {};
    if (search) {
      where.OR = [
        { fullName: { contains: search } },
        { jobTitle: { contains: search } },
      ];
    }
    if (country) {
      where.country = country;
    }

    const total = await prisma.employee.count({ where });

    const employees = await prisma.employee.findMany({
      where,
      skip: (page - 1) * limit,
      take: limit,
      orderBy: { id: "asc" },
    });

    res.json({ data: employees, total });
  } catch (error) {
    res.status(500).json({
      error: "Failed to fetch employees"
    });
  }
};

export const getEmployeeById = async (
  req: Request,
  res: Response
) => {
  try {
    const id = Number(req.params.id);

    const employee = await prisma.employee.findUnique({
      where: { id }
    });

    if (!employee) {
      return res.status(404).json({
        error: "Employee not found"
      });
    }

    res.json(employee);
  } catch (error) {
    res.status(500).json({
      error: "Failed to fetch employee"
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

export const updateEmployee = async (
  req: Request,
  res: Response
) => {
  try {
    const id = Number(req.params.id);
    const {
      fullName,
      jobTitle,
      country,
      salary,
      department,
      employmentType
    } = req.body;

    const employee = await prisma.employee.update({
      where: { id },
      data: {
        fullName,
        jobTitle,
        country,
        salary,
        department,
        employmentType
      }
    });

    res.json(employee);
  } catch (error) {
    res.status(500).json({
      error: "Failed to update employee"
    });
  }
};

export const deleteEmployee = async (
  req: Request,
  res: Response
) => {
  try {
    const id = Number(req.params.id);

    await prisma.employee.delete({
      where: { id }
    });

    res.status(204).send();
  } catch (error) {
    res.status(500).json({
      error: "Failed to delete employee"
    });
  }
};
