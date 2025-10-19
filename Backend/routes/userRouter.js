import express from 'express';
import { createUser, getAllUsers, loginUser } from '../controllers/userController.js';

const userRouter = express.Router();

userRouter.post('/', createUser);
userRouter.get('/', getAllUsers);
userRouter.post('/login', loginUser);

export default userRouter;
