// controllers/permission.controller.js

import prisma from "../DB/db.config.js";

export const createPermission = async (req, res) => {
  try {
    const { name } = req.body;

    const permission = await prisma.permission.create({
      data: { name }
    });

    res.status(201).json(permission);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const getPermissions = async (req, res) => {
  const permissions = await prisma.permission.findMany();
  res.json(permissions);
};
