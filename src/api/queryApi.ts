import axios from "axios";
export async function queryApi(content: string, URL: string) {
    try {
        console.log("api url", URL);
        const res = await axios.post(`${import.meta.env.VITE_API_URL}/query`,
            {
                "session_id": "user123",
                "page_url": "https://gangslifestyle.com/collections/laptop-backpacks",
                "query": content,
                "top_k": 3,
                "token_init": 1,
                "end_chat": false
            }
        )

        return res.data;
    } catch (error) {
        console.error("Error in queryApi", error);
    }
}