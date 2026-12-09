import express, { Application, Request, Response } from "express";
import cors from "cors";
import { authRouter } from "./modules/auth.route";
import { auth } from "./middleware/auth";
import { jobRouter } from "./modules/Jobs/job.route";
import cookieParser from "cookie-parser";
import { categoryRouter } from "./modules/Category/category.route";
import { testimonialRouter } from "./modules/Testimonial/testimonial.route";
import { offersRouter } from "./modules/offers/offers.route";
import { stateRouter } from "./modules/state/state.route";
import { blogRouter } from "./modules/blogs/blogs.route";
import { dashboardRouter } from "./modules/Dashboard/dashboard.route";

const app: Application = express();
app.use(cookieParser());

app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    credentials: true,
  }),
);

app.get("/", (req: Request, res: Response) => {
  res.send("Hello World!");
});

app.use("/api", authRouter);
app.use("/api", jobRouter);
app.use("/api" , categoryRouter);
app.use("/api" , testimonialRouter);
app.use("/api" , offersRouter);
app.use("/api" , stateRouter);
app.use("/api", blogRouter);
app.use("/api", dashboardRouter);


export default app;
