import cors from "cors";
import express from "express";
import "dotenv/config";
import bodyParser from "body-parser";
import chatRouter from "./routes/chat.js";

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());
app.use(bodyParser.json());

app.use("/chat", chatRouter);

app.get("/health", (req, res) => {
    res.json({ message: "Server is working" });
});

app.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
});
