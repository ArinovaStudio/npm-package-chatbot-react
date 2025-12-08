import { useState, useRef, useEffect } from 'react';
import { Bot, Send } from 'lucide-react';

// Define the Message interface (using TypeScript)
interface Message {
    id: number;
    content: string;
    sender: 'user' | 'bot';
}

function ChatModal() {
    const [inputValue, setInputValue] = useState("");
    const messagesEndRef = useRef<HTMLDivElement>(null);

    // Message State - Initial data for demonstration
    const [messages, setMessages] = useState<Message[]>([
        { id: 1, content: "Hello! I'm your assistant bot. How can I help you today?", sender: 'bot' },
        { id: 2, content: "I need help with my new component. Can you show me how a long message looks when scrolling is active?", sender: 'user' },
        { id: 3, content: "Absolutely! The chat area below is now set to a fixed height (max-h-96) with overflow-y-auto, so as more messages are added, the content will scroll instead of expanding the modal indefinitely. This ensures a great user experience in both light and dark mode.", sender: 'bot' },
        { id: 4, content: "Testing message 4.", sender: 'user' },
        { id: 5, content: "Testing message 5.", sender: 'bot' },
        { id: 6, content: "Testing message 6. The scrollbar should appear now!", sender: 'user' },
    ]);

    // Scroll to the latest message whenever messages state changes
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    const handleSendMessage = () => {
        if (inputValue.trim() === "") return;

        const newMessage: Message = {
            id: Date.now(),
            content: inputValue.trim(),
            sender: "user",
        };

        // 1. Add user message
        setMessages((prevMessages) => [...prevMessages, newMessage]);
        setInputValue("");

        // 2. Simulate bot response
        setTimeout(() => {
            const botResponse: Message = {
                id: Date.now() + 1,
                content: `(Bot: Understood, you asked: "${newMessage.content}")`,
                sender: "bot",
            };
            setMessages((prevMessages) => [...prevMessages, botResponse]);
        }, 800);
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSendMessage();
        }
    };

    return (
        // Main Container: Added fixed width (w-80) and flex-col for layout
        <div className="fixed bottom-28 right-10 w-md max-h-[60vh] flex flex-col bg-white dark:bg-black/30 border border-gray-200 dark:border-black/20 rounded-2xl shadow-xl z-50 dark:backdrop-blur-xl">

            {/* Header - Fixed at Top (flex-shrink-0) */}
            <div className="flex items-center gap-3 px-4 py-3 border-b border-gray-200 dark:border-black/20 shrink-0">
                <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-white/20 flex items-center justify-center">
                    <Bot size={26} className="text-blue-600 dark:text-white" />
                </div>
                <div className='text-left'>
                    <h3 className="font-semibold text-gray-900 dark:text-white">Chat Bot</h3>
                    <p className="text-xs text-gray-600 dark:text-white/70">Always here to help</p>
                </div>
            </div>

            {/* Message Area - Scrollable Content (flex-grow, overflow-y-auto, fixed max-height) */}
            <div className="p-4 space-y-4 overflow-y-auto max-h-96 grow">
                {messages.map((message) => (
                    // OUTSIDE DIV: Conditional class for alignment (justify-start or justify-end)
                    <div
                        key={message.id}
                        className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
                    >
                        {/* MESSAGE BUBBLE: Conditional classes for background, text color, and border-radius */}
                        <div
                            className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm whitespace-pre-wrap ${message.sender === "user"
                                    ? "bg-blue-500 text-white rounded-br-md" // User (Primary Color)
                                    : "bg-gray-100 dark:bg-white/10 text-gray-900 dark:text-white rounded-bl-md" // Bot (Muted Color)
                                }`}
                        >
                            {message.content}
                        </div>
                    </div>
                ))}
                {/* Dummy div to scroll into view */}
                <div ref={messagesEndRef} />
            </div>

            {/* Input Area - Fixed at Bottom (flex-shrink-0) */}
            <div className="w-full p-4 border-t border-gray-200 dark:border-black/20 shrink-0">
                <div className="flex gap-2">
                    <input
                        type="text"
                        placeholder="Type a message..."
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyDown={handleKeyPress}
                        className=" w-full px-4 pr-12 py-2 rounded-full bg-gray-100 dark:bg-white/20 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-white/70 outline-none border border-gray-300 dark:border-transparent focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400"
                    />
                    <button
                        onClick={handleSendMessage}
                        disabled={inputValue.trim() === ""}
                        className="absolute bottom-5 right-6 w-8 h-8 flex justify-center items-center bg-blue-500 dark:bg-white/20 hover:bg-blue-600 dark:hover:bg-white/30 rounded-full transition-colors disabled:opacity-50"
                    >
                        <Send size={16} className="text-white" />
                    </button>
                </div>
            </div>
        </div>
    );
}

export default ChatModal;