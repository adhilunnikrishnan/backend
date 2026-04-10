import connectToDatabase from "../config/db.js";
import argon2 from "argon2";
import { v7 as uuid7 } from "uuid";
import authRouter from "../Routes/authRoutes.js";

export const registerUser = async (req, res) => {
  console.log("register function called>>>>>>");

  try {
    const { name, email, age, password } = req.body;

    if (!name || !email || !age || !password) {
      return res
        .status(400)
        .json({ message: "name, email, age, password is required" });
    }

    const db = await connectToDatabase();

    const existingUser = await db.collection("users").findOne({ email });

    if (existingUser) {
      return res.status(400).json({ message: "user already exist" });
    }

    const hashPassword = await argon2.hash(password);

    console.log("hashed password>>>");

    const inputData = {
      name,
      email,
      age,
      password: hashPassword,
      userId: uuid7(),
    };

    console.log("input data>>>>>");

    const result = await db.collection("users").insertOne(inputData);

    console.log("database query result", result);

    res.status(200).json({ message: "user registered succsfuly" });
  } catch (error) {
    console.error("error registering user", error);

    res.status(500).json({ message: "internel server error" });
  }
};

export const getUsers = async (req, res) => {
  console.log("getuser function called>>>>>");

  try {
    const db = await connectToDatabase();

    const users = await db.collection("users").find({}).toArray();
    res.json(users);

  } catch (error) {
    console.error("error getting user", error);

    res.status(500).json({ message: "internel server error" });
  }
};

export const userById = async (req, res) => {
  console.log("user by id function>>>>");

  try {
    const { userId } = req.params;

    const db = await connectToDatabase();

    const user = await db
      .collection("users")
      .findOne({ _id: new ObjectId(userId) });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json(user);

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};