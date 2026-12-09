import express from "express";
const app = express();
app.use(express.json())

// All Routers
import authRouter from "./routes/auth.routes.js"

// using all routes here 

app.use("/api/auth",authRouter)



export default app;
