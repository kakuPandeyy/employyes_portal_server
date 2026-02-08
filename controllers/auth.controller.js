import prisma from '../DB/db.config.js';

import brcypt from 'bcrypt';

import jwt from 'jsonwebtoken';

export const login = async (req, res) => {
  try {
     
    
      const { email, password } =req.body;


      
    // 1️⃣ Find user by email and explicitly select password
   const employee = await prisma.employee.findUnique({
  where: { email },
  include: {
    role: {
      include: {
        permissions: {
          include: {
            permission: true
          }
        }
      }
    }
  }
});




    console.log(employee)
    // 2️⃣ If user not found
    if (!employee) {
      return res.status(400).json({ message: "User not found" });
    }

    // 3️⃣ Compare password
    const isPasswordValid = await brcypt.compare(password, employee.password);

    if (!isPasswordValid) {
      return res.status(401).json({ message: "Incorrect password" });
    }
 const permissionNames = employee.role.permissions.map(
  (rp) => rp.permission.name
);

console.log(permissionNames);

    // 4️⃣ Generate JWT
    const token = jwt.sign(
      { id: employee.id, email: employee.email , permissions :permissionNames },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    // 5️⃣ Send response (exclude password)
    res.status(200).json({
      message: "Login successful",
      token,
      user: {
        id: employee.id,
        username: employee.username,
        email: employee.email,
      },
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: 'some technical issue try after some time' });
  }
};
