export type FutureHardwareType =
  | "thermometer"
  | "sous-vide"
  | "air-fryer"
  | "crock-pot"
  | "smart-fridge"
  | "oven";

export interface HardwareIntegrationAdapter {
  type: FutureHardwareType;
  connect: () => Promise<void>;
  readMetrics?: () => Promise<Record<string, string | number>>;
}

export const futureHardwareRegistry: HardwareIntegrationAdapter[] = [];
