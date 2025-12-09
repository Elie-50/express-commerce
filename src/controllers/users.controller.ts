import { Request, Response } from "express";

export const getAll = (_: Request, res: Response) => {
  return res.json({ message: "List of users" });
};

export const post = (req: Request, res: Response) => {
  const { name } = req.body;
  return res.json({ message: `User ${name} created` });
};