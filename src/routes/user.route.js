import { Router } from 'express'; // Importing the Router from express  

// Importing controller functions
import { logoutUser, registerUser, loginUser } from '../controllers/user.controller.js';

// Creating a router instance
const router = Router();

// Defining routes and linking them to controller functions
router.route('/register').post(registerUser);
router.route('/login').post(loginUser);
router.route('/logout').post(logoutUser)



export default router;
