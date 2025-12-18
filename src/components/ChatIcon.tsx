import { useState, useEffect } from 'react';
import { MessageCircle, X } from 'lucide-react';
import ChatModal from './ChatModal';

interface ChatWidgetProps {
    buttonClass?: string;
    modalClass?: string;
}

export default function ChatWidget({
    buttonClass,
    modalClass
}: ChatWidgetProps) {
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        sessionStorage.setItem("current_url", window.location.href);
    }, [])

    const basePositionClasses = "fixed bottom-6 right-6 lg:right-10";

    return (
        <>
            <div
                onClick={() => setIsOpen(!isOpen)}
                className={`
                    flex justify-center items-center 
                    ${basePositionClasses} 
                    w-10 h-10 rounded-full bg-blue-500 text-white 
                    cursor-pointer shadow-xl z-[999]
                    transition-all duration-300 ease-in-out
                    hover:scale-105 active:scale-110
                    /* Dark Mode Styling */
                    dark:bg-black/70 dark:shadow-2xl dark:shadow-blue-900/50
                    ${buttonClass || ''}
                `}
            >
                {isOpen ? (
                    <X size={26} className="transition-all duration-300" />
                ) : (
                    <MessageCircle size={24} className="transition-all duration-300" />
                )}
            </div>

            {/* 2. The Chat Modal */}
            {isOpen && <ChatModal className={modalClass} />}
        </>
    );
}