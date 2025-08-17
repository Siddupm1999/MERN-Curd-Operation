import express from 'express';
import {
  create,
  deleteUser,
  getAllUsers,
  getUserById,
  update,
} from '../controller/userController.js';

const route = express.Router();

route.post('/user', create);         // Create user
route.get('/user', getAllUsers);     // Get all users
route.get('/user/:id', getUserById); // Get user by ID
route.put('/user/:id', update);      // Update user
route.delete('/user/:id', deleteUser); // Delete user

export default route;
