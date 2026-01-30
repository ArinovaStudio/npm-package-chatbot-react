import axios from "axios";

const API_BASE_URL = "https://projectai.arinova.studio:7080";      

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export interface ScrapeResponse {
  success: boolean;
  session_id: string; 
  message?: string;
}

export async function initializeSession(url: string, apiKey: string): Promise<string | null> {
  try {
    console.log(url);
    const encodedKey = btoa(apiKey); // base64 encoding

    const res = await apiClient.post<ScrapeResponse>("/scrape", {
      url: "https://gangslifestyle.com", // we need to replace with "url" variable when deploy,
      apiKey: encodedKey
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


export async function queryApi(query: string, sessionId: string, page_url: string, apiKey: string) {
  try {
    console.log(page_url);
    const encodedKey = btoa(apiKey); // base64 encoding

    const res = await apiClient.post("/query", {
      session_id: sessionId,
      page_url: "https://gangslifestyle.com", // we need to replace with "page_url" variable when deploy
      query: query,
      top_k: 4,
      apiKey: encodedKey
    });

    return res.data;
  } catch (error) {
    console.error("Error in queryApi", error);
    throw error;
  }
}