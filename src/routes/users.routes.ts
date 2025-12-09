import { Router } from "express";
import { getAll, post } from "../controllers/users.controller";

const usersRouter = Router();

usersRouter.get("/", getAll);

usersRouter.post("/", post);

export default usersRouter;