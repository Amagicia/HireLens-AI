import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import morgan from "morgan";
import authRouter from "./routes/auth.routes.js";

const app = express();
const isProd = process.env.NODE_ENV === "production";

// CORS configuration
app.use(
    cors({
        origin: process.env.CLIENT_URL || "http://localhost:5173",
        credentials: true,
        methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    })
);

// Body & cookie parsers
app.use(express.json({ limit: "16kb" }));
app.use(express.urlencoded({ extended: true, limit: "16kb" }));
app.use(cookieParser());

// HTTP Request Logger (Morgan)
morgan.token("user-id", (req) => req.user?._id || "guest");

app.use(
    morgan(
        isProd
            ? ':remote-addr - :user-id ":method :url" :status :res[content-length] - :response-time ms'
            : "dev",
        {
            skip: (req) => req.originalUrl === "/api/v1/health",
        }
    )
);

// Health check endpoint
app.get("/api/v1/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Server is running properly",
        timestamp: new Date().toISOString(),
    });
});

// Routes
app.use("/api/auth", authRouter);

export default app;