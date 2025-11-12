import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";

const app = express();

// ----------------------------
// Middleware
// ----------------------------
app.use(cors({
  origin: "http://localhost:5174",
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// ----------------------------
// Routes
// ----------------------------
import userRouter from "./routes/user.routes.js";
import blogRouter from "./routes/blog.routes.js";
import commentRouter from "./routes/comment.routes.js";
import categoryRouter from "./routes/category.routes.js";

app.use('/api/v1/users', userRouter);
app.use('/api/v1/blogs', blogRouter);
app.use('/api/v1/blogs', commentRouter);      // comment routes nested under blogs
app.use('/api/v1/categories', categoryRouter);
app.use('/api/v1/blogs', blogRouter);       // search route under /blogs/search

// ----------------------------
// Export app
// ----------------------------
export { app };
