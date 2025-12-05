import { inferChartFromImage } from "./visualInference";
import type { DetectedChartIntent } from "../types";

// Re-exporting the logic from visualInference to satisfy file presence requirements
// and ensuring it matches the expected signature.

export { inferChartFromImage };

/**
 * Legacy wrapper if needed by other components, but preferring the visualInference export.
 */
export async function inferChartFromFilename(file: File): Promise<DetectedChartIntent> {
    return inferChartFromImage(file);
}
