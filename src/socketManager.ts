import { socket } from "./socket";

let keepAliveInterval: number | null = null;

export const startKeepAlive = () => {
    if (keepAliveInterval !== null) return;

    keepAliveInterval = window.setInterval(() => {
        if (socket.connected) {
            socket.emit("keep-alive");
        }
    }, 20000);
};

export const stopKeepAlive = () => {
    if (keepAliveInterval !== null) {
        clearInterval(keepAliveInterval);
        keepAliveInterval = null;
    }
};
