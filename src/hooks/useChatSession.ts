import { useState, useEffect } from "react";
import { CHAT_STORAGE_KEY } from "../utils/storageKeys";
import type { Message } from "../types/chat";

export function useChatSession() {
    const initialMessage: Message = {
        id: 1,
        sender: "bot",
        content: "Hello! I'm your assistant bot."
    };

    const [messages, setMessages] = useState<Message[]>(() => {
        const saved = sessionStorage.getItem(CHAT_STORAGE_KEY);
        return saved ? JSON.parse(saved) : [initialMessage];
    });

    useEffect(() => {
        sessionStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(messages));
    }, [messages]);

    return { messages, setMessages };
}
