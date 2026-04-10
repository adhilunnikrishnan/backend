import { Router } from "express";
import {getUsers, registerUser, userById } from "../controllers/authController.js";

const authRouter = Router()

authRouter.post("/register", registerUser)

authRouter.get("/get", getUsers)

authRouter.get("/users/:id", userById)

export default authRouter