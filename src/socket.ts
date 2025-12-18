import { io, Socket } from "socket.io-client";

interface ServerToClientEvents {
    "bot-message": (content: string) => void;
}

interface ClientToServerEvents {
    "user-message": (content: string) => void;
    "keep-alive": () => void;
}

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL;

export const socket: Socket<
    ServerToClientEvents,
    ClientToServerEvents
> = io(SOCKET_URL, {
    transports: ["polling", "websocket"],
    autoConnect: false,
    reconnection: true,
    reconnectionAttempts: Infinity,
    reconnectionDelay: 1000,
    timeout: 20000
});
