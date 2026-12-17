import { NextFunction, Request, Response } from "express";
import supabase from "../config/supabase";

// Must run after requireAuth. Reads the role from the `profiles` table
// (not user_metadata, which the user can modify themselves).
export function requireRole(role: string) {
  return async (req: Request, res: Response, next: NextFunction) => {
    const userId = res.locals.user?.id;

    if (!userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const { data, error } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", userId)
      .single();

    if (error || !data) {
      return res.status(403).json({ message: "Unable to verify role" });
    }

    if (data.role !== role) {
      return res.status(403).json({ message: "Forbidden" });
    }

    next();
  };
}
