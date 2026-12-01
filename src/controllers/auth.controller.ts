import { Request, Response } from "express";
import { AuthService } from "../services/auth.service";
import { User } from "../models/user";

const authService = new AuthService();

export const signin = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    const result = await authService.signin(email, password);

    res.status(200).json(result);
  } catch (error) {
    res.status(401).json({
      message: error instanceof Error ? error.message : "Something went wrong",
    });
  }
};

export const signup = async (req: Request, res: Response) => {
  try {
    const { email, password, name, role, phone_number } = req.body;

    const result = await authService.signup(
      new User(email, password, name, role, phone_number),
    );

    res.status(200).json(result);
  } catch (error) {
    res.status(401).json({
      message: error instanceof Error ? error.message : "Something went wrong",
    });
  }
};

export const profile = async (req: Request, res: Response) => {
  try {
    const { id } = req.body;

    const result = await authService.profile(id);

    res.status(200).json(result);
  } catch (error) {
    res.status(401).json({
      message: error instanceof Error ? error.message : "Something went wrong",
    });
  }
};
