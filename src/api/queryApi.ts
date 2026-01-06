import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_URL; 
const API_KEY = import.meta.env.VITE_API_KEY;      

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
    "x-api-key": API_KEY,  
  },
});

export interface ScrapeResponse {
  success: boolean;
  session_id: string; 
  message?: string;
}

export async function initializeSession(url: string): Promise<string | null> {
  try {
    console.log(url);

    const res = await apiClient.post<ScrapeResponse>("/scrape", {
      url: "https://gangslifestyle.com", // we need to replace with "url" variable when deploy
    });

    if (res.data.success && res.data.session_id) {
      return res.data.session_id;
    }
    return null;
  } catch (error) {
    console.error("Failed to initialize session (Scrape):", error);
    throw error;
  }
}


export async function queryApi(query: string, sessionId: string, page_url: string) {
  try {
    console.log(page_url);

    const res = await apiClient.post("/query", {
      session_id: sessionId,
      page_url: "https://gangslifestyle.com", // we need to replace with "page_url" variable when deploy
      query: query,
      top_k: 4,
    });

    return res.data;
  } catch (error) {
    console.error("Error in queryApi", error);
    throw error;
  }
}