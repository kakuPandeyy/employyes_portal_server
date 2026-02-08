// controllers/role.controller.js
import prisma from '../DB/db.config.js';

export const updateRolePermissions = async (req, res) => {
  const roleId = Number(req.params.id);
  const { permissionIds } = req.body;

  if (!Array.isArray(permissionIds)) {
    return res.status(400).json({
      message: 'permissionIds must be an array'
    });
  }

  try {
    const role = await prisma.role.findUnique({
      where: { id: roleId }
    });

    if (!role) {
      return res.status(404).json({ message: 'Role not found' });
    }

    await prisma.$transaction(async (tx) => {
      // 1️⃣ Remove existing permissions
      await tx.rolePermission.deleteMany({
        where: { roleId }
      });

      // 2️⃣ Add new permissions
      if (permissionIds.length > 0) {
        const data = permissionIds.map((permissionId) => ({
          roleId,
          permissionId
        }));

        await tx.rolePermission.createMany({
          data
        });
      }
    });

    res.json({
      message: 'Role permissions updated successfully'
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: 'Failed to update role permissions'
    });
  }
};
