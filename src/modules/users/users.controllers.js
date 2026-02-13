import { Router } from "express";
import { deleteUser, getUser, login, signup, updateUser } from "./users.services.js";
import { authenticate } from "../auth/auth.services.js";
export const userRouter = Router();
userRouter.post("/signup", signup) 
userRouter.post("/login", login)
userRouter.patch("/",authenticate, updateUser)
userRouter.delete("/", authenticate, deleteUser)
userRouter.get("/",authenticate,getUser)