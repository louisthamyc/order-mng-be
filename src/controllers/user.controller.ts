import { Request, Response } from "express";
import { UserService } from "../services/user.service";

const userService = new UserService();

export const getWorkers = async (_req: Request, res: Response) => {
  try {
    const result = await userService.getWorkers();

    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({
      message: error instanceof Error ? error.message : "Something went wrong",
    });
  }
};
