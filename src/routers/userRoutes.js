
import express from 'express';
import { createUser, getUser } from '../controllers/userController.js';
const router=express.Router();


router.get('/',getUser);
router.get("/",createUser);

export default router;