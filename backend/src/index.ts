import express from "express";
import cors from "cors";
import { ENV } from "./config/env";
import { clerkMiddleware } from '@clerk/express'
import { getCorsOrigin } from "./config/cors";

import userRouter from "./routes/userRoutes";
import productRouter from "./routes/productRouter";
import commentRouter from "./routes/commentRouter";

const app = express();

app.use(cors({
  origin: getCorsOrigin(ENV.FRONTEND_URL),
  credentials: true,
}));
app.use(clerkMiddleware());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  return res.json({
    message: "hello world",
    endpoint: {
      users: "/api/users",
      products: "/api/products",
      comments: "/api/comments"
    }
  });
});

app.use("/api/user", userRouter);
app.use("/api/products", productRouter);
app.use("/api/comments", commentRouter);

app.listen(ENV.PORT, () => {
  console.log("server is running at PORT :", ENV.PORT);
});


