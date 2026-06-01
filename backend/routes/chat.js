import express from "express";
import "dotenv/config";
import OpenAI from "openai";

const router = express.Router();

router.post("/", async (req, res) => {
    const { messages } = req.body;

    try {
        const openai = new OpenAI({
            apiKey: process.env.OPENAI_API_KEY,
        });

        const messagesWithSystem = [
            { role: "system", content: "You are a helpful assistant" },
            ...messages,
        ];

        const response = await openai.chat.completions.create({
            model: "gpt-3.5-turbo",
            messages: messagesWithSystem,
        });

        const aiMessage = response.choices[0].message;
        console.log("AI response: ", aiMessage);

        res.status(200).json({
            role: aiMessage.role,
            content: aiMessage.content,
        });
    } catch (error) {
        console.error("Failed to get response: ", error);
        res.status(500).json({
            error: "Failed to get response",
        });
    }
});

export default router;
