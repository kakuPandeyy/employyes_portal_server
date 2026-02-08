// controllers/employee.controller.js
import prisma from "../DB/db.config.js";
import bcrypt from "bcrypt";

export const createEmployee = async (req, res) => {
  try {
    const { name, email, password, roleId } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    const employee = await prisma.employee.create({
      data: {
        name,
        email,
        password: hashedPassword,
        roleId: 5
      }
    });

    res.status(201).json(employee);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const getEmployees = async (req, res) => {
  const employees = await prisma.employee.findMany({
    include: {
      role: {
        include: {
          permissions: {
            include: { permission: true }
          }
        }
      }
    }
  });
  res.json(employees);
};
