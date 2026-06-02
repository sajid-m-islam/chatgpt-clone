import { useState } from "react";
import axios from "axios";

const baseURL = import.meta.env.VITE_BASE_URL;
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
            const response = await axios.post(`${baseURL}/chat`, {
                messages: updatedMessages,
            });

            setMessages([...updatedMessages, response.data]);

            setNewMessage("");
        } catch (error) {
            console.error("Failed to get response: ", error);
        }
    };

    return (
        <div className="min-h-screen flex flex-col items-center p-6 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100">
            <h1 className="text-3xl font-semibold mb-4">ChatGPT Clone</h1>

            <div className="w-full max-w-2xl flex-1 overflow-auto border border-gray-200 dark:border-gray-700 p-4 rounded-md mb-4 bg-white dark:bg-slate-800">
                {messages.length === 0 && (
                    <p className="text-sm text-gray-500">
                        No messages yet. Start the conversation.
                    </p>
                )}
                {messages.map((message, index) => (
                    <div key={index} className="mb-2">
                        <span className="font-semibold mr-2">
                            {message.role}:
                        </span>
                        <span>{message.content}</span>
                    </div>
                ))}
            </div>

            <div className="w-full max-w-2xl flex gap-2">
                <input
                    className="flex-1 border border-gray-300 dark:border-gray-600 rounded px-3 py-2 bg-white dark:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-300"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="Type a message..."
                    onKeyDown={(e) => {
                        if (e.key === "Enter") sendMessage();
                    }}
                />

                <button
                    className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
                    onClick={sendMessage}
                >
                    Send
                </button>
            </div>
        </div>
    );
}

export default App;
