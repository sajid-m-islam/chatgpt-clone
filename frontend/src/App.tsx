import { useState } from "react";
import axios from "axios";

interface Message {
    role: string;
    content: string;
}

function App() {
    const [messages, setMessages] = useState<Message[]>([]);
    const [newMessage, setNewMessage] = useState("");

    const sendMessage = async () => {
        if (!newMessage.trim()) return;

        const updatedMessages = [
            ...messages,
            { role: "user", content: newMessage },
        ];

        setMessages(updatedMessages);

        try {
            const response = await axios.post("http://localhost:5000/chat", {
                messages: updatedMessages,
            });

            setMessages([...updatedMessages, response.data]);

            setNewMessage("");
        } catch (error) {
            console.error("Failed to get response: ", error);
        }
    };

    return (
        <>
            <h1>ChatGPT Clone</h1>
            <div
                style={{
                    border: "2px solid",
                    padding: "1rem",
                    overflowY: "scroll",
                }}
            >
                {messages.map((message, index) => (
                    <div key={index}>
                        <strong>{message.role}:</strong> {message.content}
                    </div>
                ))}
            </div>

            <input
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
            />

            <button onClick={sendMessage}>Send Message</button>
        </>
    );
}

export default App;
