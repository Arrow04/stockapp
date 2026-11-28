import { API_BASE } from "@/lib/config";

export const api = {
  health: () => fetch(`${API_BASE}/health`).then((r) => r.json()),
};
