import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding started...');

  /* =========================
     1️⃣ ROLES
  ========================== */

  const superAdminRole = await prisma.role.upsert({
    where: { name: 'SUPER_ADMIN' },
    update: {},
    create: { name: 'SUPER_ADMIN' },
  });

  const hrRole = await prisma.role.upsert({
    where: { name: 'HR' },
    update: {},
    create: { name: 'HR' },
  });

  console.log('✅ Roles seeded');

  /* =========================
     2️⃣ PERMISSIONS
  ========================== */

  const permissionsList = [
    'CREATE_EMPLOYEE',
    'UPDATE_EMPLOYEE',
    'DELETE_EMPLOYEE',
    'VIEW_EMPLOYEE',
    'CREATE_ROLE',
    'UPDATE_ROLE',
    'ASSIGN_PERMISSION',
  ];

  const permissions = [];

  for (const perm of permissionsList) {
    const permission = await prisma.permission.upsert({
      where: { name: perm },
      update: {},
      create: { name: perm },
    });
    permissions.push(permission);
  }

  console.log('✅ Permissions seeded');

  /* =========================
     3️⃣ ROLE → PERMISSIONS
  ========================== */

  // SUPER_ADMIN gets ALL permissions
  await prisma.rolePermission.createMany({
    data: permissions.map((p) => ({
      roleId: superAdminRole.id,
      permissionId: p.id,
    })),
    skipDuplicates: true,
  }); 

  // HR gets limited permissions
  const hrPermissions = permissions.filter((p) =>
    ['CREATE_EMPLOYEE', 'VIEW_EMPLOYEE', 'UPDATE_EMPLOYEE'].includes(p.name)
  );

  await prisma.rolePermission.createMany({
    data: hrPermissions.map((p) => ({
      roleId: hrRole.id,
      permissionId: p.id,
    })),
    skipDuplicates: true,
  });

  console.log('✅ Role permissions mapped');

  /* =========================
     4️⃣ ADMIN EMPLOYEE
  ========================== */

  

  const hashedPassword = await bcrypt.hash('admin123', 10);

  await prisma.employee.upsert({
    where: { email: 'admin@company.com' },
    update: {
      roleId: superAdminRole.id,
    },
    create: {
      name: 'Super Admin',
      email: 'admin@company.com',
      password: hashedPassword,
      roleId: superAdminRole.id,
    },
  });

  console.log('✅ Admin employee seeded');
  console.log('🌱 Seeding completed successfully');
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
