import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express"
import studentAuthRouter from "./routes/students/studentAuth.route.js";
import { handleError } from "./middlewares/errors/error.middleware.js";
import announceRouter from "./routes/announcement/announce.route.js";
import teacherRouter from "./routes/teacher/auth/teacherAuth.route.js";
const app = express();
app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);
// students routes
app.use("/", studentAuthRouter);
app.use("/", announceRouter);
app.use("/", teacherRouter);
app.use(handleError);
export default app;
