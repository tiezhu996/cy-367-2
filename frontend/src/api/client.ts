import { API_BASE_URL } from "../constants/app";
import type { OverviewResponse } from "../types";

export async function fetchOverview(): Promise<OverviewResponse> {
  const response = await fetch(`${API_BASE_URL}/overview`, {
    headers: { Accept: "application/json" },
  });

  if (!response.ok) {
    throw new Error(`Overview request failed: ${response.status}`);
  }

  return response.json() as Promise<OverviewResponse>;
}

export async function toggleStar(key: string): Promise<{ key: string; starred: boolean }> {
  const response = await fetch(`${API_BASE_URL}/overview/star`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({ key }),
  });

  if (!response.ok) {
    throw new Error(`Toggle star request failed: ${response.status}`);
  }

  return response.json() as Promise<{ key: string; starred: boolean }>;
}
