import { hasSimulation } from "@/data/labs/simulationCatalog";
import type { LabId } from "@/data/labs/types";

export const VIRTUAL_TAB_ID = "virtual";

export type LabHash =
  | { type: "empty" }
  | { type: "lesson"; lessonId: string }
  | { type: "tab"; tabId: string; simulationId?: string }
  | { type: "unknown" };

export function virtualLabHash(simulationId?: string | null): string {
  return simulationId
    ? `#${VIRTUAL_TAB_ID}/${encodeURIComponent(simulationId)}`
    : `#${VIRTUAL_TAB_ID}`;
}

export function parseLabHash(
  hash: string,
  options: {
    labId: LabId;
    lessonIds: readonly string[];
    extraTabIds?: readonly string[];
  },
): LabHash {
  const raw = hash.startsWith("#") ? hash.slice(1) : hash;
  if (!raw) return { type: "empty" };

  let decoded: string;
  try {
    decoded = decodeURIComponent(raw);
  } catch {
    return { type: "unknown" };
  }

  if (options.lessonIds.includes(decoded)) {
    return { type: "lesson", lessonId: decoded };
  }

  if (decoded === VIRTUAL_TAB_ID) {
    return { type: "tab", tabId: VIRTUAL_TAB_ID };
  }

  if (decoded.startsWith(`${VIRTUAL_TAB_ID}/`)) {
    const simulationId = decoded.slice(VIRTUAL_TAB_ID.length + 1);
    if (simulationId && hasSimulation(options.labId, simulationId)) {
      return { type: "tab", tabId: VIRTUAL_TAB_ID, simulationId };
    }
    return { type: "tab", tabId: VIRTUAL_TAB_ID };
  }

  if (
    ["lessons", VIRTUAL_TAB_ID, "quiz", "progress"].includes(decoded) ||
    options.extraTabIds?.includes(decoded)
  ) {
    return { type: "tab", tabId: decoded };
  }

  return { type: "unknown" };
}
