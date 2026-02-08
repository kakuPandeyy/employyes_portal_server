// controllers/role.controller.js
import prisma from "../DB/db.config.js";
export const createRole = async (req, res) => {
  const { name,description,permissionIds } = req.body;

  try {
    const result = await prisma.$transaction(async (tx) => {
      // 1. Create role
      const role = await tx.role.create({
        data: { name ,description}
      });

      // 2. Create role-permission mapping
      if (permissionIds?.length) {
        const mappings = permissionIds.map((permissionId) => ({
          roleId: role.id,
          permissionId
        }));

        await tx.rolePermission.createMany({
          data: mappings
        });
      }

      return role;
    });

    res.status(201).json({
      message: 'Role created successfully',
      data: result
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Role creation failed' });
  }
};

export const getRolesWithPermissionsAndEmployees = async (req, res) => {
  try {
    const roles = await prisma.role.findMany({
      include: {
        permissions: {
          include: {
            permission: true,
          },
        },
        employees: {
          select: {
            id: true,
            name: true,
            email: true,
            createdAt: true,
          },
        },
      },
    });

    // Optional: format response (recommended)
    const formattedRoles = roles.map(role => ({
      id: role.id,
      name: role.name,
      description: role.description,
      permissions: role.permissions.map(rp => rp.permission.name),
      employees: role.employees,
      employeeCount: role.employees.length,
    }));

    res.status(200).json({
      success: true,
      data: formattedRoles,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch roles",
    });
  }
};