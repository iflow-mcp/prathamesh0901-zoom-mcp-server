import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const ZOOM_CLIENT_ID = process.env.ZOOM_CLIENT_ID ?? "";
const ZOOM_CLIENT_SECRET = process.env.ZOOM_CLIENT_SECRET ?? "";
const ZOOM_ACCOUNT_ID = process.env.ZOOM_ACCOUNT_ID ?? "";

// For testing purposes, allow running without credentials
// Use mock token if credentials are missing
const USE_MOCK_TOKEN = !ZOOM_CLIENT_ID || !ZOOM_CLIENT_SECRET || !ZOOM_ACCOUNT_ID;

export async function fetchZoomAccessToken(): Promise<string> {
  // Return mock token for testing if credentials are missing
  if (USE_MOCK_TOKEN) {
    return "mock_token_for_testing";
  }

  const tokenEndpoint = "https://zoom.us/oauth/token";
  const credentials = Buffer.from(`${ZOOM_CLIENT_ID}:${ZOOM_CLIENT_SECRET}`).toString("base64");

  try {
    const response = await axios.post(
      `${tokenEndpoint}?grant_type=account_credentials&account_id=${ZOOM_ACCOUNT_ID}`,
      {},
      {
        headers: {
          Authorization: `Basic ${credentials}`,
          "Content-Type": "application/x-www-form-urlencoded",
        },
      }
    );

    return response.data.access_token;
  } catch (error: any) {
    console.error("Zoom token fetch failed:", error.response?.data || error.message);
    throw new Error("Failed to retrieve Zoom access token.");
  }
}

export let accessToken: {
  token: string,
  lastUpdated: string
} = {
  token: '',
  lastUpdated: ''
};