import { useState, useRef, useEffect } from 'react';
import { Bot, Send } from 'lucide-react';
import { queryApi } from '../api/queryApi';
import { useChatSession } from "../hooks/useChatSession";
import type { Message } from "../types/chat";
import ProductCarousel from "../components/ProductCarousel"
import type { Product } from "../types/chat";


interface ChatModalProps {
    className?: string;
    headerClass?: string;
    bodyClass?: string;
    inputClass?: string;
}

export default function ChatModal({
    className,
    headerClass,
    bodyClass,
    inputClass
}: ChatModalProps) {

    const [inputValue, setInputValue] = useState("");
    const { messages, setMessages } = useChatSession();

    const messagesEndRef = useRef<HTMLDivElement>(null);
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    // Auto-resize textarea
    useEffect(() => {
        if (textareaRef.current) {
            textareaRef.current.style.height = 'auto';
            textareaRef.current.style.height = textareaRef.current.scrollHeight + 'px';
        }
    }, [inputValue]);

    // Scroll to bottom
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    const handleSendMessage = async () => {
        if (!inputValue.trim()) return;
        const currentUrl = sessionStorage.getItem("current_url") || "";

        const userText = inputValue;

        const userMsg: Message = {
            id: Date.now(),
            content: userText,
            sender: "user"
        };

        setMessages(prev => [...prev, userMsg]);
        setInputValue("");
        if (textareaRef.current) {
            textareaRef.current.style.height = "auto";
        }

        try {
            const botReply = await queryApi(userText, currentUrl);

            const botProducts: Product[] = botReply.top_results.map((item: Product) => ({
                product_title: item.product_title,
                long_description: item.long_description,
                price_current: item.price_current,
                price_original: item.price_original,
                discount_percent: item.discount_percent,
                URL: item.URL,
            }));

            const botMsg: Message = {
                id: Date.now() + 1,
                content: botProducts,
                sender: "bot"
            };

            console.log("botReply", botReply)

            setMessages(prev => [...prev, botMsg]);
        } catch (error) {
            setMessages(prev => [
                ...prev,
                {
                    id: Date.now() + 2,
                    content: "Sorry, something went wrong.",
                    sender: "bot"
                }
            ]);
        }
    };

    return (
        <div
            className={`
                fixed bottom-20 right-4 lg:right-10 
                w-11/12 sm:w-80 md:w-96 lg:w-1/4 max-h-[85vh] 
                bg-white/30 dark:bg-black/70 dark:text-white 
                border border-gray-200 dark:border-white/10 
                rounded-2xl shadow-xl flex flex-col z-50 
                backdrop-blur-xl transition-all
                ${className || ""}
            `}
        >
            {/* HEADER */}
            <div
                className={`
                    flex items-center gap-3 px-4 py-3 
                    border-b border-gray-200 dark:border-white/10
                    ${headerClass || ""}
                `}
            >
                <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-white/20 flex items-center justify-center">
                    <Bot size={26} className="text-blue-600 dark:text-white" />
                </div>

                <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">Chat Bot</h3>
                    <p className="text-xs text-gray-600 dark:text-white/70">Always here to help</p>
                </div>
            </div>

            {/* MESSAGE AREA */}
            <div
                className={`
        p-4 space-y-2 overflow-y-auto flex-1
        ${bodyClass || ""}
    `}
            >
                {messages.map(msg => {
                    const isUser = msg.sender === "user";
                    const isText = typeof msg.content === "string";

                    return (
                        <div
                            key={msg.id}
                            className={`flex ${isUser ? "justify-end" : "justify-start"}`}
                        >
                            {/* TEXT MESSAGE */}
                            {isText && (
                                <div
                                    className={`
                            max-w-[80%] px-4 py-2 text-sm rounded-2xl whitespace-pre-wrap
                            ${isUser
                                            ? "bg-blue-500 text-white rounded-br-md"
                                            : "bg-gray-100 dark:bg-white/10 dark:text-white rounded-bl-md"
                                        }
                        `}
                                >
                                    {msg.content}

                                </div>
                            )}

                            {/* PRODUCT MESSAGE */}
                            {Array.isArray(msg.content) && !("error" in msg) && (
                                <div className="w-full pt-2 pb-10">
                                    <ProductCarousel products={msg.content} />
                                </div>
                            )}

                            {/* ERROR MESSAGE */}
                            {"error" in msg && (
                                <div className="max-w-[80%] px-4 py-2 text-sm rounded-2xl bg-red-100 text-red-600 dark:bg-red-500/20">
                                    {msg.error}
                                </div>
                            )}
                        </div>
                    );
                })}

                <div ref={messagesEndRef} />
            </div>


            {/* INPUT AREA */}
            <div className="p-4 border-t border-gray-200 dark:border-white/10 relative flex items-end gap-2">
                <textarea
                    ref={textareaRef}
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === "Enter" && !e.shiftKey) {
                            e.preventDefault();
                            handleSendMessage();
                        }
                    }}
                    placeholder="Type a message..."
                    rows={1}
                    className={`
                        w-full px-4 py-3 rounded-2xl 
                        bg-gray-100 dark:bg-white/20 
                        border border-gray-300 dark:border-transparent
                        outline-none resize-none overflow-hidden pb-2
                        min-h-[44px] max-h-[120px]
                        ${inputClass || ""}
                    `}
                />

                {/* Send Button */}
                <button
                    onClick={handleSendMessage}
                    disabled={!inputValue.trim()}
                    className="
                        /* Added margin-bottom to align with bottom of input area */
                        mb-1
                        w-9 h-9 rounded-full cursor-pointer
                        flex justify-center items-center flex-shrink-0
                        bg-blue-500 hover:bg-blue-600 
                        dark:bg-white/20 dark:hover:bg-white/30 
                        transition disabled:opacity-40
                    "
                >
                    <Send size={16} className="text-white" />
                </button>
            </div>
        </div>
    );
}