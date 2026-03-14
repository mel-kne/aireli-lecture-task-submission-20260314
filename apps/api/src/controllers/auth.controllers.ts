import { Request, Response } from 'express';
import { createUser } from "../models/User"

export const registerUser = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400).json({ message: "Email and password are required." });
      return;
    }

    const user = await createUser({
      id: "",
      email,
      password
    });

    if (!user) {
      res.status(409).json({ message: "User could not be created. The email may already be in use." });
      return;
    }

    res.status(201).json(user);
  } catch (err: any) {
    console.error(err);
    res.status(500).json({ message: err?.message || "Internal server error." });
  }
};
