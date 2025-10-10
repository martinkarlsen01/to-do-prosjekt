import express from "express";
import cors from "cors";
import pool from "./db.js";
import tasksRouter from "./routes/tasks.js";
import usersRouter from "./routes/users.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/tasks", tasksRouter);
app.use("/users", usersRouter);

app.get("/", (req, res) => {
  res.json({ message: "Todo API with login is running 🚀" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});