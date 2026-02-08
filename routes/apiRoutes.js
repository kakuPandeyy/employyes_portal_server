import express from 'express';
// Import controller functions for CRUD logic
import { createEmployee ,getEmployees} from "../controllers/employee.controller.js"
import {createPermission,getPermissions} from "../controllers/permission.controller.js"
import {createRole,getRolesWithPermissionsAndEmployees} from "../controllers/role.controller.js"
import {updateRolePermissions } from "../controllers/updateRolePremisson.controller.js"
import verifyToken from '../middleware/authenticate.js';
import authorizePermission from '../middleware/authorizePermission.js';

 // Create a new router instance
 const router = express.Router();



router.post('/employe', verifyToken,authorizePermission("CREATE_EMPLOYEE") ,createEmployee);
router.post('/roles', verifyToken,authorizePermission("CREATE_ROLE") ,createRole);
router.post('/permission', verifyToken, authorizePermission("ASSIGN_PERMISSION"),createPermission);
router.get('/employe', verifyToken, authorizePermission("VIEW_EMPLOYEE"),getEmployees);
router.put('/roles/:id', verifyToken, authorizePermission("UPDATE_ROLE"),updateRolePermissions);
router.get('/permission', verifyToken, getPermissions);
router.get('/roles',getRolesWithPermissionsAndEmployees);

export default router;
