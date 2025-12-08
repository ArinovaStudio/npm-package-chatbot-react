import { useState } from 'react';
import { MessageCircle, Plus } from 'lucide-react';
import ChatModal from './ChatModal';

function ChatIcon() {
    const [isOpen, setIsopen] = useState(true);

    const toggleOpen = () => {
        setIsopen(!isOpen);
    }

    return (
        <>
            {/* Chat Icon (Hover Area) */}
            < div className="flex justify-center items-center fixed bottom-10 right-16 w-14 h-14 rounded-full bg-white cursor-pointer shadow-lg z-50 transition-all duration-300 hover:scale-110 dark:bg-black/30 dark:text-white"
                onClick={toggleOpen}
            >
                {isOpen ? <Plus size={30} className='rotate-45' /> : <MessageCircle size={24} className="font-bold" />
                }
            </div >

            {isOpen && <ChatModal />}
        </>
    )
}

export default ChatIcon